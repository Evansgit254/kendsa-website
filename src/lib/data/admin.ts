// Everything the admin dashboard reads and writes (spec section 15). Like the
// rest of src/lib/data/, every value reaches the database as a parameter, and
// rows are mapped to plain types before they leave this file.
//
// Nothing here checks who is asking. The pages and Server Actions that call it
// check the session first: see src/lib/admin/session.ts.

import type { ContentKey } from "@/content/types";
import type { Sql } from "./sql";

export type AdminUser = { id: number; email: string; name: string };

export type AdminUserForSignIn = AdminUser & {
  username: string | null;
  passwordHash: string;
  isActive: boolean;
};

export type NoticeStatus = "published" | "scheduled" | "draft";

export type AdminNotice = {
  id: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  /** Markdown. */
  body: string;
  attachmentUrl: string;
  attachmentLabel: string;
  /** ISO date and time. */
  publishedAt: string;
  isPublished: boolean;
  updatedAt: string;
  status: NoticeStatus;
};

/** What a notice form sends. The slug is made by the database. */
export type NoticeInput = {
  title: string;
  category: string;
  summary: string;
  body: string;
  attachmentUrl: string;
  attachmentLabel: string;
  /** ISO date and time. */
  publishedAt: string;
  isPublished: boolean;
};

export type AdminCategory = {
  id: number;
  name: string;
  sortOrder: number;
  /** How many documents it holds, published or not. */
  documents: number;
};

export type AdminDownload = {
  id: number;
  categoryId: number;
  categoryName: string;
  title: string;
  fileUrl: string;
  fileType: string;
  fileSizeKb: number | null;
  sortOrder: number;
  isPublished: boolean;
  updatedAt: string;
};

export type DownloadInput = {
  categoryId: number;
  title: string;
  fileUrl: string;
  fileType: string;
  fileSizeKb: number | null;
  sortOrder: number;
  isPublished: boolean;
};

/** When a content document was last saved in the dashboard, and by whom. */
export type ContentSave = { updatedAt: string; updatedBy: string | null };

type Row = Record<string, unknown>;

const iso = (value: unknown) => new Date(value as string | Date).toISOString();
const text = (value: unknown) => (value == null ? "" : String(value));
const orNull = (value: string) => (value.trim() === "" ? null : value.trim());

function toUser(row: Row): AdminUser {
  return {
    id: Number(row.id),
    email: String(row.email),
    name: String(row.name),
  };
}

function toNotice(row: Row, now: Date): AdminNotice {
  const publishedAt = iso(row.published_at);
  const isPublished = Boolean(row.is_published);
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category),
    summary: text(row.summary),
    body: String(row.body),
    attachmentUrl: text(row.attachment_url),
    attachmentLabel: text(row.attachment_label),
    publishedAt,
    isPublished,
    updatedAt: iso(row.updated_at),
    status: !isPublished
      ? "draft"
      : new Date(publishedAt) > now
        ? "scheduled"
        : "published",
  };
}

function toDownload(row: Row): AdminDownload {
  return {
    id: Number(row.id),
    categoryId: Number(row.category_id),
    categoryName: String(row.category_name),
    title: String(row.title),
    fileUrl: String(row.file_url),
    fileType: text(row.file_type),
    fileSizeKb: row.file_size_kb == null ? null : Number(row.file_size_kb),
    sortOrder: Number(row.sort_order),
    isPublished: Boolean(row.is_published),
    updatedAt: iso(row.updated_at),
  };
}

export function createAdminStore(sql: Sql, now: () => Date = () => new Date()) {
  return {
    // --- Accounts and sessions ---------------------------------------------

    /**
     * The account that signs in with this email address or this username. A
     * username never holds an "@" and an email address always does, so one
     * identifier cannot match two accounts.
     */
    async findUserForSignIn(
      identifier: string,
    ): Promise<AdminUserForSignIn | null> {
      const rows = await sql`
        select id, email, name, username, password_hash, is_active
        from admin_users
        where lower(email) = lower(${identifier})
           or username = lower(${identifier})`;
      const row = rows[0];
      if (!row) return null;
      return {
        ...toUser(row),
        username: row.username == null ? null : String(row.username),
        passwordHash: String(row.password_hash),
        isActive: Boolean(row.is_active),
      };
    },

    /**
     * `email` is the account's email address when the sign-in named an
     * account, by either its address or its username, and what was typed
     * otherwise.
     */
    async recordAttempt(email: string, ip: string, succeeded: boolean) {
      await sql`
        insert into admin_login_attempts (email, ip, succeeded)
        values (${email.toLowerCase()}, ${ip}, ${succeeded})`;
    },

    /** Failed sign-ins in the last `minutes`, for this address and from this network address. */
    async recentFailures(email: string, ip: string, minutes: number) {
      const since = new Date(now().getTime() - minutes * 60_000).toISOString();
      const rows = await sql`
        select
          count(*) filter (where email = ${email.toLowerCase()})::int as by_email,
          count(*) filter (where ip = ${ip})::int as by_ip
        from admin_login_attempts
        where not succeeded and attempted_at > ${since}`;
      return {
        byEmail: Number(rows[0]?.by_email ?? 0),
        byIp: Number(rows[0]?.by_ip ?? 0),
      };
    },

    async createSession(tokenHash: string, userId: number, expiresAt: Date) {
      await sql`
        insert into admin_sessions (token_hash, user_id, expires_at)
        values (${tokenHash}, ${userId}, ${expiresAt.toISOString()})`;
      await sql`
        update admin_users set last_login_at = now() where id = ${userId}`;
    },

    /** The officer a session belongs to, while it has not ended and the account is active. */
    async findSession(tokenHash: string): Promise<AdminUser | null> {
      const rows = await sql`
        select u.id, u.email, u.name
        from admin_sessions s
        join admin_users u on u.id = s.user_id
        where s.token_hash = ${tokenHash}
          and s.expires_at > ${now().toISOString()}
          and u.is_active`;
      return rows[0] ? toUser(rows[0]) : null;
    },

    async deleteSession(tokenHash: string) {
      await sql`delete from admin_sessions where token_hash = ${tokenHash}`;
    },

    /** Signs an officer out everywhere, or everywhere but one session. */
    async deleteSessionsForUser(userId: number, exceptTokenHash = "") {
      await sql`
        delete from admin_sessions
        where user_id = ${userId} and token_hash <> ${exceptTokenHash}`;
    },

    async passwordHashOf(userId: number): Promise<string | null> {
      const rows = await sql`
        select password_hash from admin_users where id = ${userId}`;
      return rows[0] ? String(rows[0].password_hash) : null;
    },

    async setPassword(userId: number, passwordHash: string) {
      await sql`
        update admin_users set password_hash = ${passwordHash}
        where id = ${userId}`;
    },

    /** Clears sessions that have ended and sign-in attempts over a day old. */
    async tidy() {
      const dayAgo = new Date(now().getTime() - 86_400_000).toISOString();
      await sql`
        delete from admin_sessions where expires_at <= ${now().toISOString()}`;
      await sql`
        delete from admin_login_attempts where attempted_at < ${dayAgo}`;
    },

    // --- Notices -----------------------------------------------------------

    /** Every notice, published or not, newest first. */
    async listNotices(): Promise<AdminNotice[]> {
      const rows = await sql`
        select id, slug, title, category, summary, body, attachment_url,
               attachment_label, published_at, is_published, updated_at
        from notices
        order by published_at desc, id desc`;
      const at = now();
      return rows.map((row) => toNotice(row, at));
    },

    async getNotice(id: number): Promise<AdminNotice | null> {
      const rows = await sql`
        select id, slug, title, category, summary, body, attachment_url,
               attachment_label, published_at, is_published, updated_at
        from notices
        where id = ${id}`;
      return rows[0] ? toNotice(rows[0], now()) : null;
    },

    /** Adds a notice. The database makes its slug from the title. */
    async createNotice(input: NoticeInput): Promise<{ id: number }> {
      const rows = await sql`
        insert into notices
          (title, category, summary, body, attachment_url, attachment_label,
           published_at, is_published)
        values
          (${input.title}, ${input.category}, ${orNull(input.summary)},
           ${input.body}, ${orNull(input.attachmentUrl)},
           ${orNull(input.attachmentLabel)}, ${input.publishedAt},
           ${input.isPublished})
        returning id`;
      return { id: Number(rows[0].id) };
    },

    /** Changes a notice. Its slug, which is its address, stays as it is. */
    async updateNotice(id: number, input: NoticeInput): Promise<boolean> {
      const rows = await sql`
        update notices set
          title = ${input.title},
          category = ${input.category},
          summary = ${orNull(input.summary)},
          body = ${input.body},
          attachment_url = ${orNull(input.attachmentUrl)},
          attachment_label = ${orNull(input.attachmentLabel)},
          published_at = ${input.publishedAt},
          is_published = ${input.isPublished}
        where id = ${id}
        returning id`;
      return rows.length > 0;
    },

    /** Deletes a notice that is not published. A published one is left alone. */
    async deleteNotice(id: number): Promise<boolean> {
      const rows = await sql`
        delete from notices
        where id = ${id} and not is_published
        returning id`;
      return rows.length > 0;
    },

    // --- Downloads ---------------------------------------------------------

    async listCategories(): Promise<AdminCategory[]> {
      const rows = await sql`
        select c.id, c.name, c.sort_order, count(d.id)::int as documents
        from download_categories c
        left join downloads d on d.category_id = c.id
        group by c.id
        order by c.sort_order, c.name`;
      return rows.map((row) => ({
        id: Number(row.id),
        name: String(row.name),
        sortOrder: Number(row.sort_order),
        documents: Number(row.documents),
      }));
    },

    /** Fails with a unique violation when the name is taken. */
    async createCategory(name: string, sortOrder: number) {
      await sql`
        insert into download_categories (name, sort_order)
        values (${name}, ${sortOrder})`;
    },

    async updateCategory(id: number, name: string, sortOrder: number) {
      await sql`
        update download_categories
        set name = ${name}, sort_order = ${sortOrder}
        where id = ${id}`;
    },

    /** Deletes a category that holds no documents. One that holds any is left alone. */
    async deleteCategory(id: number): Promise<boolean> {
      const rows = await sql`
        delete from download_categories c
        where c.id = ${id}
          and not exists (select 1 from downloads d where d.category_id = c.id)
        returning c.id`;
      return rows.length > 0;
    },

    /** Every document, published or not, in the order of the Downloads page. */
    async listDownloads(): Promise<AdminDownload[]> {
      const rows = await sql`
        select d.id, d.category_id, c.name as category_name, d.title,
               d.file_url, d.file_type, d.file_size_kb, d.sort_order,
               d.is_published, d.updated_at
        from downloads d
        join download_categories c on c.id = d.category_id
        order by c.sort_order, c.name, d.sort_order, d.title`;
      return rows.map(toDownload);
    },

    async getDownload(id: number): Promise<AdminDownload | null> {
      const rows = await sql`
        select d.id, d.category_id, c.name as category_name, d.title,
               d.file_url, d.file_type, d.file_size_kb, d.sort_order,
               d.is_published, d.updated_at
        from downloads d
        join download_categories c on c.id = d.category_id
        where d.id = ${id}`;
      return rows[0] ? toDownload(rows[0]) : null;
    },

    async createDownload(input: DownloadInput): Promise<{ id: number }> {
      const rows = await sql`
        insert into downloads
          (category_id, title, file_url, file_type, file_size_kb, sort_order,
           is_published)
        values
          (${input.categoryId}, ${input.title}, ${input.fileUrl},
           ${orNull(input.fileType)}, ${input.fileSizeKb}, ${input.sortOrder},
           ${input.isPublished})
        returning id`;
      return { id: Number(rows[0].id) };
    },

    async updateDownload(id: number, input: DownloadInput): Promise<boolean> {
      const rows = await sql`
        update downloads set
          category_id = ${input.categoryId},
          title = ${input.title},
          file_url = ${input.fileUrl},
          file_type = ${orNull(input.fileType)},
          file_size_kb = ${input.fileSizeKb},
          sort_order = ${input.sortOrder},
          is_published = ${input.isPublished}
        where id = ${id}
        returning id`;
      return rows.length > 0;
    },

    /** Deletes a document that is not published. A published one is left alone. */
    async deleteDownload(id: number): Promise<boolean> {
      const rows = await sql`
        delete from downloads
        where id = ${id} and not is_published
        returning id`;
      return rows.length > 0;
    },

    // --- Page content ------------------------------------------------------

    /** When each document was last saved. A document never saved is missing. */
    async contentSaves(): Promise<Partial<Record<ContentKey, ContentSave>>> {
      const rows = await sql`
        select c.key, c.updated_at, u.name as updated_by
        from site_content c
        left join admin_users u on u.id = c.updated_by`;
      const saves: Partial<Record<ContentKey, ContentSave>> = {};
      for (const row of rows) {
        saves[String(row.key) as ContentKey] = {
          updatedAt: iso(row.updated_at),
          updatedBy: row.updated_by == null ? null : String(row.updated_by),
        };
      }
      return saves;
    },

    /** One document as stored, or undefined when it has never been saved. */
    async storedDocument(key: ContentKey): Promise<unknown> {
      const rows = await sql`select data from site_content where key = ${key}`;
      return rows[0]?.data;
    },

    /** Saves a document that has already been checked against its schema. */
    async saveContent(key: ContentKey, data: unknown, userId: number) {
      const json = JSON.stringify(data);
      await sql`
        insert into site_content (key, data, updated_by)
        values (${key}, ${json}::jsonb, ${userId})
        on conflict (key) do update
          set data = excluded.data,
              updated_by = excluded.updated_by,
              updated_at = now()`;
    },

    // --- Overview ----------------------------------------------------------

    async counts() {
      const rows = await sql`
        select
          (select count(*)::int from notices
            where is_published and published_at <= now()) as notices_published,
          (select count(*)::int from notices
            where not is_published or published_at > now()) as notices_hidden,
          (select count(*)::int from downloads where is_published) as downloads_published,
          (select count(*)::int from downloads where not is_published) as downloads_hidden`;
      const row = rows[0] ?? {};
      return {
        noticesPublished: Number(row.notices_published ?? 0),
        noticesHidden: Number(row.notices_hidden ?? 0),
        downloadsPublished: Number(row.downloads_published ?? 0),
        downloadsHidden: Number(row.downloads_hidden ?? 0),
      };
    },
  };
}

export type AdminStore = ReturnType<typeof createAdminStore>;
