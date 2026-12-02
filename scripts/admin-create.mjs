// Makes an account for the admin dashboard, or sets a new password for one
// that exists (spec section 15.3). Run it with `npm run admin:create`.
//
// It asks for the email address, the name, an optional username and the
// password. The password is not shown as it is typed, is never printed, and is
// stored only as a hash. An officer signs in with the email address or the
// username.

import { createInterface } from "node:readline/promises";
import { emailProblem, usernameProblem } from "./lib/accounts.mjs";
import { connect } from "./lib/connect.mjs";
import { hashPassword, passwordProblem } from "./lib/password.mjs";

async function ask(question) {
  const prompt = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  try {
    return (await prompt.question(question)).trim();
  } finally {
    prompt.close();
  }
}

/** Reads a line without showing it. */
function askHidden(question) {
  if (!process.stdin.isTTY) {
    throw new Error(
      "Run this in a terminal, so that the password can be typed without being shown.",
    );
  }
  return new Promise((resolve, reject) => {
    process.stdout.write(question);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.setEncoding("utf8");
    let typed = "";
    function done(result) {
      process.stdin.setRawMode(false);
      process.stdin.pause();
      process.stdin.off("data", onData);
      process.stdout.write("\n");
      result();
    }
    function onData(chunk) {
      for (const key of chunk) {
        if (key === "\r" || key === "\n") return done(() => resolve(typed));
        if (key === "\u0003") {
          return done(() => reject(new Error("Stopped.")));
        }
        if (key === "\u007f" || key === "\b") typed = typed.slice(0, -1);
        else typed += key;
      }
    }
    process.stdin.on("data", onData);
  });
}

const { db, host, close } = await connect();
try {
  console.log(`Database: ${host}`);

  const email = (await ask("Email address: ")).toLowerCase();
  const badEmail = emailProblem(email);
  if (badEmail) throw new Error(badEmail);

  const existing = await db.query(
    "select id, name from admin_users where lower(email) = $1",
    [email],
  );
  const account = existing[0];
  if (account) {
    console.log(
      `${account.name} already has an account. This will set a new password and sign them out everywhere.`,
    );
  }
  const name = account ? account.name : await ask("Name: ");
  if (!name) throw new Error("A name is needed.");

  let username = null;
  if (!account) {
    username =
      (
        await ask("Username (optional, press Enter for none): ")
      ).toLowerCase() || null;
    if (username) {
      const badUsername = usernameProblem(username);
      if (badUsername) throw new Error(badUsername);
      const taken = await db.query(
        "select 1 from admin_users where username = $1",
        [username],
      );
      if (taken.length > 0) {
        throw new Error("Another account already has that username.");
      }
    }
  }

  const password = await askHidden("Password (at least 12 characters): ");
  const problem = passwordProblem(password);
  if (problem) throw new Error(problem);
  if ((await askHidden("The password again: ")) !== password) {
    throw new Error("The two passwords are not the same.");
  }

  const hash = await hashPassword(password);
  if (account) {
    await db.query(
      "update admin_users set password_hash = $1, is_active = true where id = $2",
      [hash, account.id],
    );
    await db.query("delete from admin_sessions where user_id = $1", [
      account.id,
    ]);
    console.log(`Done. The password for ${email} is changed.`);
  } else {
    await db.query(
      "insert into admin_users (email, name, username, password_hash) values ($1, $2, $3, $4)",
      [email, name, username, hash],
    );
    console.log(
      `Done. ${name} can now sign in at /admin with ${username ? `${username} or ${email}` : email}.`,
    );
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await close();
}
