import Elysia from "elysia";
import { annotationsSchema } from "../validators/annotation.schema";
import { db } from "@/database/client";
import { annotations } from "@/database/schema/annotations";
import { annotationTags } from "@/database/schema/annotations_tags";
import { tags } from "@/database/schema/tags";
import { blockTags } from "@/database/schema/block_tags";
import { eq } from "drizzle-orm";

export const createAnnotations = new Elysia()
.post("/annotations", async ({ body, set }) => {
    const result = annotationsSchema.safeParse(body)

    if (!result.success) {
        set.status = 400
        return { error: 'Validation error', details: result.error.message }
    }
 
    try {
        const { data } = result
        await db.transaction(async (tx) => {
            // Step 1: Create the annotation
            const [annotation] = await tx.insert(annotations).values(data).returning();

            if (data.tags && data.tags.length > 0) {
                // Step 2: Process tags
                for (const tagName of data.tags) {
                    // Find or create the tag
                    let tag = await tx.query.tags.findFirst({
                        where: eq(tags.name, tagName)
                    });

                    if (!tag) {
                        [tag] = await tx.insert(tags).values({ name: tagName, color: '#000000' }).returning();
                    }

                    // Step 3: Associate tag with the annotation
                    await tx.insert(annotationTags).values({
                        annotation_id: annotation.id,
                        tag_id: tag.id
                    }).onConflictDoNothing();

                    // Step 4: Associate tag with the block (THE NEW LOGIC)
                    await tx.insert(blockTags).values({
                        block_id: data.block_id,
                        tag_id: tag.id,
                    }).onConflictDoNothing();
                }
            }
        })
        set.status = 201
    } catch (error) {
        set.status = 500
        return { error: error }
    }
})
