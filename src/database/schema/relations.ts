import { relations } from "drizzle-orm/relations";
import { blocks } from "./blocks";
import { tags } from "./tags";
import { annotations } from "./annotations";
import { annotationTags } from "./annotations_tags";
import { blockTags } from "./block_tags";

export const blocksRelations = relations(blocks, ({ many }) => ({
    annotations: many(annotations),
    blockTags: many(blockTags),
  }));
  
  export const annotationsRelations = relations(annotations, ({ one, many }) => ({
    block: one(blocks, {
      fields: [annotations.block_id],
      references: [blocks.id],
    }),
    annotationTags: many(annotationTags),
  }));
  
  export const tagsRelations = relations(tags, ({ many }) => ({
    annotationTags: many(annotationTags),
    blockTags: many(blockTags),
  }));
  
  export const annotationTagsRelations = relations(annotationTags, ({ one }) => ({
    annotation: one(annotations, {
      fields: [annotationTags.annotation_id],
      references: [annotations.id],
    }),
    tag: one(tags, {
      fields: [annotationTags.tag_id],
      references: [tags.id],
    }),
  }));

  export const blockTagsRelations = relations(blockTags, ({ one }) => ({
    block: one(blocks, {
      fields: [blockTags.block_id],
      references: [blocks.id],
    }),
    tag: one(tags, {
      fields: [blockTags.tag_id],
      references: [tags.id],
    }),
  }));