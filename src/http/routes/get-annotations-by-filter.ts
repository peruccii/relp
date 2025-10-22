import { db } from "@/database/client";
import Elysia from "elysia";
import z4 from "zod/v4";
import { inArray, eq, and, exists } from "drizzle-orm";
import { tags } from "@/database/schema/tags";
import { annotationTags } from "@/database/schema/annotations_tags";
import { annotations } from "@/database/schema/annotations";

export const getAnnotationsByFilter = new Elysia().get(
    "/annotations",
    async ({ query }) => {
        const tagNames = Array.isArray(query.tags)
            ? query.tags // array de varias tags
            : [query.tags]; // so existe 1 tag

        const result = await db.query.annotations.findMany({
            where: exists(
                db
                    .select()
                    .from(annotationTags)
                    .innerJoin(tags, eq(annotationTags.tag_id, tags.id))
                    .where(
                        and(
                            eq(annotationTags.annotation_id, annotations.id),
                            inArray(tags.name, tagNames),
                        ),
                    ),
            ),
            with: {
                annotationTags: {
                    with: {
                        tag: true,
                    },
                },
            },
        });

        return result.map(({ annotationTags, ...annotation }) => ({
            ...annotation,
            tags: annotationTags.map(({ tag }) => tag),
        }));
    },
    {
        query: z4.object({
            tags: z4.union([z4.string(), z4.array(z4.string())]),
        }),
    },
);

