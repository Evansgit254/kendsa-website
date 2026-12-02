-- A username for the admin dashboard, as another way to sign in besides the
-- email address (spec section 15.3). It is optional. It is lower case and
-- holds no "@", so it can never be mistaken for an email address.

alter table admin_users
  add column username text
    constraint admin_users_username_format
    check (username ~ '^[a-z0-9][a-z0-9._-]{2,29}$');

create unique index admin_users_username_idx
  on admin_users (username)
  where username is not null;
