import { pgTable } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import { randomUUIDv7 } from "bun";

export const blocks = pgTable("blocks", {
    id: t.uuid().primaryKey().$defaultFn(() => randomUUIDv7()),
    name: t.varchar("name", { length: 30 }).notNull(),
    hex_color: t.varchar("hex_color", { length: 7 }).notNull(),
    priority: t.integer("priority").default(0).notNull(),
    created_at: t.timestamp().defaultNow(),
});

export type newBlock = typeof blocks.$inferInsert;