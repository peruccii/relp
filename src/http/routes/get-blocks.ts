import { db } from "@/database/client";
import Elysia from "elysia";

export const getBlocks = new Elysia()
.get("/blocks", async () => {
    return await db.query.blocks.findMany()
})