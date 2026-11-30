import { pgEnum, pgTable, text } from "drizzle-orm/pg-core";

export const mediaEnum = pgEnum("media", ["image", "video"]);

export const users = pgTable("users", {
  id: text("id").notNull(),
  username: text("username").notNull().unique(),
});

// TODO: Add schema
