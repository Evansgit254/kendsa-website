import { describe, expect, it } from "vitest";
import {
  checkCategoryForm,
  checkDownloadForm,
  checkNoticeForm,
  parseId,
} from "@/lib/admin/forms";
import { formatDateTime, fromNairobiInput, toNairobiInput } from "@/lib/format";
import {
  hasDatabase,
  hasLocalDatabase,
  isLaunchedWithoutDatabase,
} from "@/lib/env";

function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

const notice = {
  title: "A notice",
  category: "",
  summary: "",
  body: "Some text.",
  attachmentUrl: "",
  attachmentLabel: "",
  publishedAt: "2026-12-01T09:00",
  isPublished: "on",
};

describe("checkNoticeForm", () => {
  it("reads a good form, with Kenyan time and a default category", () => {
    const checked = checkNoticeForm(form(notice));
    expect(checked.ok && checked.input).toEqual({
      title: "A notice",
      category: "Notice",
      summary: "",
      body: "Some text.",
      attachmentUrl: "",
      attachmentLabel: "",
      publishedAt: "2026-12-01T06:00:00.000Z",
      isPublished: true,
    });
  });

  it("treats a box that is not ticked as not published", () => {
    const checked = checkNoticeForm(form({ ...notice, isPublished: "" }));
    expect(checked.ok && checked.input.isPublished).toBe(false);
  });

  it("reports what is missing, and hands back what was typed", () => {
    const checked = checkNoticeForm(
      form({ ...notice, title: "  ", body: "", publishedAt: "soon" }),
    );
    expect(checked.ok).toBe(false);
    expect(!checked.ok && Object.keys(checked.errors).sort()).toEqual([
      "body",
      "publishedAt",
      "title",
    ]);
    expect(checked.values.publishedAt).toBe("soon");
  });

  it("accepts a file on this site or on the web, and nothing else", () => {
    for (const attachmentUrl of [
      "/downloads/poster.png",
      "https://res.cloudinary.com/demo/image/upload/poster.png",
    ]) {
      expect(checkNoticeForm(form({ ...notice, attachmentUrl })).ok).toBe(true);
    }
    for (const attachmentUrl of [
      "javascript:alert(1)",
      "mailto:someone@example.org",
      "poster.png",
      "//evil.example/poster.png",
    ]) {
      const checked = checkNoticeForm(form({ ...notice, attachmentUrl }));
      expect(!checked.ok && checked.errors.attachmentUrl).toBeTruthy();
    }
  });

  it("asks for the file when only its description is given", () => {
    const checked = checkNoticeForm(
      form({ ...notice, attachmentLabel: "The poster" }),
    );
    expect(!checked.ok && checked.errors.attachmentUrl).toContain(
      "Add the link",
    );
  });

  it("refuses a title that is too long", () => {
    const checked = checkNoticeForm(
      form({ ...notice, title: "a".repeat(201) }),
    );
    expect(!checked.ok && checked.errors.title).toContain("The most is 200");
  });
});

describe("checkDownloadForm", () => {
  const download = {
    categoryId: "3",
    title: "Membership form",
    fileUrl: "/downloads/form.pdf",
    fileType: "pdf",
    fileSizeKb: "",
    sortOrder: "",
    isPublished: "",
  };

  it("reads a good form", () => {
    const checked = checkDownloadForm(form(download));
    expect(checked.ok && checked.input).toEqual({
      categoryId: 3,
      title: "Membership form",
      fileUrl: "/downloads/form.pdf",
      fileType: "PDF",
      fileSizeKb: null,
      sortOrder: 0,
      isPublished: false,
    });
  });

  it("reports each field that is wrong", () => {
    const checked = checkDownloadForm(
      form({
        ...download,
        categoryId: "",
        fileUrl: "javascript:alert(1)",
        fileType: "a pdf",
        fileSizeKb: "big",
        sortOrder: "-1",
      }),
    );
    expect(!checked.ok && Object.keys(checked.errors).sort()).toEqual([
      "categoryId",
      "fileSizeKb",
      "fileType",
      "fileUrl",
      "sortOrder",
    ]);
  });
});

describe("checkCategoryForm", () => {
  it("needs a name, and takes a position or none", () => {
    expect(checkCategoryForm(form({ name: "", sortOrder: "" })).ok).toBe(false);
    const checked = checkCategoryForm(form({ name: " Forms ", sortOrder: "" }));
    expect(checked.ok && checked.input).toEqual({
      name: "Forms",
      sortOrder: 0,
    });
  });
});

describe("parseId", () => {
  it("takes a whole number above zero and nothing else", () => {
    expect(parseId("12")).toBe(12);
    expect(parseId(7)).toBe(7);
    for (const value of [
      "0",
      "-1",
      "1.5",
      "1e3",
      "abc",
      "",
      "12; drop",
      null,
    ]) {
      expect(parseId(value), String(value)).toBeNull();
    }
  });
});

describe("dates in the dashboard", () => {
  it("shows a time in Kenyan time and reads it back", () => {
    expect(toNairobiInput("2026-12-01T06:00:00.000Z")).toBe("2026-12-01T09:00");
    expect(fromNairobiInput("2026-12-01T09:00")).toBe(
      "2026-12-01T06:00:00.000Z",
    );
    // Midnight in Nairobi is still the day before in UTC.
    expect(toNairobiInput("2026-12-31T21:30:00.000Z")).toBe("2027-01-01T00:30");
  });

  it("refuses what is not a date and time", () => {
    for (const value of ["", "2026-12-01", "tomorrow", "2026-13-45T99:99"]) {
      expect(fromNairobiInput(value), value).toBeNull();
    }
  });

  it("writes a date and time in the site's style", () => {
    expect(formatDateTime("2026-12-04T06:05:00.000Z")).toBe(
      "4 Dec 2026, 09:05",
    );
  });
});

describe("the local database", () => {
  const local = {
    LOCAL_DATABASE_URL: "http://127.0.0.1:5555",
    LOCAL_DATABASE_TOKEN: "token",
  };

  it("is used when it is running and there is no real database", () => {
    expect(hasLocalDatabase(local)).toBe(true);
    expect(hasDatabase(local)).toBe(true);
    expect(
      hasLocalDatabase({ LOCAL_DATABASE_URL: local.LOCAL_DATABASE_URL }),
    ).toBe(false);
  });

  it("gives way to the real database", () => {
    expect(hasLocalDatabase({ ...local, DATABASE_URL: "postgres://x" })).toBe(
      false,
    );
  });

  it("does not count as a database for a launched site", () => {
    expect(
      isLaunchedWithoutDatabase({ ...local, ALLOW_INDEXING: "true" }),
    ).toBe(true);
  });
});
