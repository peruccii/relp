import { blockSchema } from "../validators/block.schema"
import { Elysia } from 'elysia'
import { db } from "@/database/client"
import { blocks } from "@/database/schema/blocks"

export const createBlock = new Elysia()
.post("/blocks", async  ({ body, set }) => {
      try {
        await db.insert(blocks).values(body)  
        set.status = 201
      } catch (error) {
        set.status = 500
        return { error: error }
      }
    }, {
      body: blockSchema,
    }
)
