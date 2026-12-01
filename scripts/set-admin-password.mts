import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import nextEnv from "@next/env";
import postgres from "postgres";
import { hashPassword } from "../src/auth/password.ts";

const DEFAULT_USERNAME = "admin";
const MIN_PASSWORD_LENGTH = 5;

let isInputHidden = false;

const terminalOutput = new Writable({
  write(chunk, _encoding, done) {
    if (!isInputHidden) process.stdout.write(chunk);
    done();
  },
});

const prompt = createInterface({ input: process.stdin, output: terminalOutput, terminal: true });

async function askHidden(question: string) {
  process.stdout.write(question);
  isInputHidden = true;
  const answer = await prompt.question("");
  isInputHidden = false;
  process.stdout.write("\n");
  return answer;
}

async function askNewPassword() {
  const password = await askHidden("New password: ");
  const confirmation = await askHidden("Repeat password: ");

  if (password !== confirmation) throw new Error("The passwords don't match.");
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`The password needs at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  return password;
}

async function saveUser(username: string, password: string) {
  nextEnv.loadEnvConfig(process.cwd());
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is not set. Add it to .env.local.");

  const sql = postgres(databaseUrl, { prepare: false });
  const passwordHash = await hashPassword(password);

  try {
    const [user] = await sql`
      insert into users (username, password_hash)
      values (${username}, ${passwordHash})
      on conflict (username) do update set password_hash = excluded.password_hash
      returning id`;
    await sql`delete from sessions where user_id = ${user.id}`;
  } finally {
    await sql.end();
  }
}

async function main() {
  const username = process.argv[2] ?? DEFAULT_USERNAME;

  try {
    const password = await askNewPassword();
    await saveUser(username, password);
    console.log(`Saved the password for "${username}". Existing sessions were logged out.`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  } finally {
    prompt.close();
  }
}

main();
