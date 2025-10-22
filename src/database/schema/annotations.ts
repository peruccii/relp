import { pgTable } from "drizzle-orm/pg-core";
import { randomUUIDv7 } from "bun";
import * as t from "drizzle-orm/pg-core";
import { pgEnum } from "drizzle-orm/pg-core";
import { blocks } from "./blocks";


export const typeAnnotationEnum = pgEnum('type_annotation', ['text', 'video', 'image']);

export const annotations = pgTable('annotations', {
    id: t.uuid().primaryKey().$defaultFn(() => randomUUIDv7()),
    block_id: t.uuid('block_id')
      .notNull()    
      .references(() => blocks.id, { onDelete: 'cascade' }),
    type: typeAnnotationEnum('type').notNull(),
    content: t.text('content'), 
    file_url: t.varchar('file_url', { length: 500 }),
    created_at: t.timestamp('created_at').defaultNow().notNull(),
    updated_at: t.timestamp('updated_at').defaultNow().notNull(),
  });
  