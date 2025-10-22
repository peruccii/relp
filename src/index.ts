import { Elysia } from "elysia";
import { createBlock } from "./http/routes/create-block";
import { createAnnotations } from "./http/routes/create-annotations";
import { getBlocks } from "./http/routes/get-blocks";
import { getAnnotations } from "./http/routes/get-annotations";
import { getAnnotationsByFilter } from "./http/routes/get-annotations-by-filter";
import { getTags } from "./http/routes/get-tags";

const app = new Elysia()
.use(createBlock)
.use(createAnnotations)
.use(getBlocks)
.use(getAnnotations)
.use(getAnnotationsByFilter)
.use(getTags)
.listen(3333);


console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
