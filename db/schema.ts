import {
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  bigint,
  integer,
} from "drizzle-orm/pg-core";

export const mediaEnum = pgEnum("media_type", ["image", "video"]);

export const users = pgTable("users", {
  id: text("id").primaryKey().notNull(),
  username: text("username").notNull().unique(),
  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const posts = pgTable("posts", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  userId: text("user_id")
    .references(() => users.id, {
      onDelete: "cascade",
    })
    .notNull(),
  content: text("content"),
  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom().notNull(),
  postId: uuid("post_id")
    .references(() => posts.id, { onDelete: "cascade" })
    .notNull(),
  type: mediaEnum("type").notNull(),
  storageKey: text("storage_key").notNull().unique(),
  mimeType: text("mime_type").notNull(),
  size: bigint("size", { mode: "number" }).notNull(),
  width: integer("width"),
  height: integer("height"),
  duration: integer("duration"),
});
