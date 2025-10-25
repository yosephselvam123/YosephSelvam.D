import {
  bigint,
  date,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const STATUS_ENUM = pgEnum("status", [
  "PENDING",
  "APPROVED",
  "REJECTED",
]);
export const ROLE_ENUM = pgEnum("role", ["USER", "ADMIN"]);
export const BOOK_STATUS_ENUM = pgEnum("borrow_status", [
  "RETURNED",
  "BORROWED",
]);

export const users = pgTable("users", {
  id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
  fullName: varchar("full_name", { length: 100 }).notNull(),
  email: text("email").notNull().unique(),
  universityId: bigint("university_id", { mode: "number" }).notNull().unique(),
  password: text("password").notNull(),
  universityCard: text("university_card").notNull(),
  role: ROLE_ENUM("role").notNull().default("USER"),
  status: STATUS_ENUM("status").notNull().default("PENDING"),
  lastActivityDate: date("last_activity_date").defaultNow().notNull(),
  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});
