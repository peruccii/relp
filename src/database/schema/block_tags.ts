import { pgTable, primaryKey, timestamp, uuid } from "drizzle-orm/pg-core";
import { blocks } from "./blocks";
import { tags } from "./tags";

export const blockTags = pgTable(
  'block_tags',
  {
    block_id: uuid('block_id')
      .notNull()
      .references(() => blocks.id, { onDelete: 'cascade' }),
    tag_id: uuid('tag_id')
      .notNull()
      .references(() => tags.id, { onDelete: 'cascade' }),
    created_at: timestamp('created_at').defaultNow().notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.block_id, t.tag_id] }),
  ]
);