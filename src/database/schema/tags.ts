import { pgTable } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";
import { randomUUIDv7 } from "bun";

export const tags = pgTable('tags', {
    id: t.uuid().primaryKey().$defaultFn(() => randomUUIDv7()),
    name: t.varchar('name', { length: 100 }).notNull().unique(),
    color: t.varchar('color', { length: 7 }), 
    created_at: t.timestamp('created_at').defaultNow().notNull(),
  });
  