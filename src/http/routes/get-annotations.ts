import { db } from "@/database/client";
import Elysia from "elysia";

export const getAnnotations = new Elysia()
  .get("/annotations", async () => {
    const annotations = await db.query.annotations.findMany({
      with: {
        annotationTags: {
          with: {
            tag: true,
          },
        },
      },
    });

    // (({ annotationTags, ...annotation }), aqui eu estou separando annotationTags de annotation e depois pegando o resto de annotations fazendo ...annotation 
    return annotations.map(({ annotationTags, ...annotation }) => ({
        ...annotation,
        tags: annotationTags.map(({tag}) => tag),  // quando usamos (({})) dentro do json ele pega o que tem dentro daquilo que voce esta mapeando
    }))
  });