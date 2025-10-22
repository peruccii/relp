import { pgTable, primaryKey, timestamp, uuid } from "drizzle-orm/pg-core";
import { integer } from "drizzle-orm/pg-core";
import { tags } from "./tags";
import { annotations } from "./annotations";

export const annotationTags = pgTable(
    'annotation_tags',
    {
      annotation_id: uuid('annotation_id')
        .notNull()
        .references(() => annotations.id, { onDelete: 'cascade' }),
      tag_id: uuid('tag_id')
        .notNull()  
        .references(() => tags.id, { onDelete: 'cascade' }),
      created_at: timestamp('created_at').defaultNow().notNull(),
    },
    (t) => [
      primaryKey({ columns: [t.annotation_id, t.tag_id] }),
    ]
  );
  