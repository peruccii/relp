import z4, { z } from "zod/v4";

export const blockSchema = z4.object({
    name: z4.string()
    .toLowerCase()
    .min(4, 'Name cant be shorter than 4 characters')
    .max(55, 'Name cant be longer than 55 characters'),
    hex_color: z4.string()
    .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/),
    priority: z4.number(), // TODO: Change to enum in schema
})

export type Block = z4.infer<typeof blockSchema>