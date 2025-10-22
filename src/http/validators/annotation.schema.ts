import z4, { z } from "zod/v4";

const uuidV7Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const annotationsSchema = z.object({
    block_id: z.string().regex(uuidV7Regex, 'Deve ser um UUID v7 válido'),
    type: z4.enum(['text', 'video', 'image']),
    content: z4.string(),
    file_url: z4.string(),
    tags: z.array(z.string()).optional().default([])
})

export type Annotation = z4.infer<typeof annotationsSchema>