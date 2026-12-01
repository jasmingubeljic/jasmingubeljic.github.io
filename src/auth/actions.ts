"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { users } from "@/db/schema";
import { hashPassword, verifyPassword } from "./password";
import { ADMIN_HOME, createSession } from "./session";

export type LoginResult = {
  status: "idle" | "invalid" | "error";
  username?: string;
};

const unknownUserHash = hashPassword(crypto.randomUUID());

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

async function findUser(username: string) {
  const [user] = await db
    .select({ id: users.id, passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.username, username));

  return user;
}

async function isPasswordCorrect(user: { passwordHash: string } | undefined, password: string) {
  const storedHash = user?.passwordHash ?? (await unknownUserHash);
  return verifyPassword(password, storedHash);
}

export async function login(_previousResult: LoginResult, formData: FormData): Promise<LoginResult> {
  const username = readField(formData, "username").trim();
  const password = readField(formData, "password");
  if (username === "" || password === "") return { status: "invalid", username };

  try {
    const user = await findUser(username);
    const isCorrect = await isPasswordCorrect(user, password);
    if (!user || !isCorrect) return { status: "invalid", username };

    await createSession(user.id);
  } catch (error) {
    console.error("Logging in failed", error);
    return { status: "error", username };
  }

  redirect(ADMIN_HOME);
}
