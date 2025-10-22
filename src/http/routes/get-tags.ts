import { db } from "@/database/client";
import { blockTags } from "@/database/schema/block_tags";
import { eq } from "drizzle-orm";
import Elysia from "elysia";
import z4 from "zod/v4";

export const getTags = new Elysia()
.get("/tags", async ({ query }) => {
    const { block_id } = query

    const tagsDoBlock = await db.query.blockTags.findMany({
        where: eq(blockTags.block_id, block_id),
        with: {
          tag: true
        }
      });
      
      const tags = tagsDoBlock.map(bt => bt.tag);

      return tags
},
{
    query: z4.object({
        block_id: z4.uuid()
    })
}
)