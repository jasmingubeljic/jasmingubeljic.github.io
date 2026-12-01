import type { JSONContent } from "@tiptap/react";
import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

const timestampWithTimezone = (name: string) => timestamp(name, { withTimezone: true });

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestampWithTimezone("created_at").notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: timestampWithTimezone("expires_at").notNull(),
  createdAt: timestampWithTimezone("created_at").notNull().defaultNow(),
});

export const pages = pgTable("pages", {
  key: text("key", { enum: ["about", "portfolio"] }).primaryKey(),
  content: jsonb("content").$type<JSONContent>().notNull().default({}),
  updatedAt: timestampWithTimezone("updated_at").notNull().defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  id: boolean("id").primaryKey().default(true),
  resumeUrl: text("resume_url"),
  updatedAt: timestampWithTimezone("updated_at").notNull().defaultNow(),
});

export const articles = pgTable(
  "articles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    author: text("author"),
    sourceUrl: text("source_url"),
    content: jsonb("content").$type<JSONContent>().notNull(),
    tags: text("tags")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestampWithTimezone("created_at").notNull().defaultNow(),
    updatedAt: timestampWithTimezone("updated_at").notNull().defaultNow(),
    deletedAt: timestampWithTimezone("deleted_at"),
  },
  (table) => [
    uniqueIndex("articles_slug_key")
      .on(table.slug)
      .where(sql`${table.deletedAt} is null`),
  ],
);
