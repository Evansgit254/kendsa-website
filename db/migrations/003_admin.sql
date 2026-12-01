-- The admin dashboard (spec section 15): the officers who can sign in, their
-- sessions, a record of sign-in attempts, and the page content they edit.

create table admin_users (
  id            bigint generated always as identity primary key,
  email         text not null,
  name          text not null,
  password_hash text not null,                         -- salted scrypt, never the password
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  last_login_at timestamptz
);
-- One account for an address, however it is capitalised.
create unique index admin_users_email_idx on admin_users (lower(email));

create trigger admin_users_updated_at
  before update on admin_users
  for each row execute function set_updated_at();

-- The browser holds the session token. Only its SHA-256 hash is kept here, so
-- a copy of this table cannot be used to sign in.
create table admin_sessions (
  token_hash text primary key,
  user_id    bigint not null references admin_users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index admin_sessions_user_idx on admin_sessions (user_id);

-- Every sign-in attempt, to slow down guessing. The email is as typed, in
-- lower case, whether or not an account has it.
create table admin_login_attempts (
  id           bigint generated always as identity primary key,
  email        text not null,
  ip           text,
  succeeded    boolean not null,
  attempted_at timestamptz not null default now()
);
create index admin_login_attempts_email_idx on admin_login_attempts (email, attempted_at desc);
create index admin_login_attempts_ip_idx on admin_login_attempts (ip, attempted_at desc);

-- The wording, links and image IDs of the pages, one JSON document for each
-- content file in src/content/. A document with no row comes from its file.
create table site_content (
  key        text primary key
               constraint site_content_key
               check (key in ('site', 'pages', 'home', 'about', 'services', 'footer')),
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by bigint references admin_users (id) on delete set null
);
