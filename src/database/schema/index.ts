import { annotations } from "./annotations";
import { annotationTags } from "./annotations_tags";
import { blockTags } from "./block_tags";
import { blocks } from "./blocks";
import { annotationsRelations, annotationTagsRelations, blocksRelations, tagsRelations } from "./relations";
import { tags } from "./tags";

export const schema = {
    blocks,
    annotations,
    tags,
    annotationTags,
    blocksRelations,
    annotationsRelations,
    tagsRelations,
    annotationTagsRelations,
    blockTags
};
