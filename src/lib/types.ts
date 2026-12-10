import { z } from "zod";

export const Movie = z.object({
	title: z.string().default(""),
	release_date: z.string().default(""),
	overview: z.string().default(""),
	poster: z.string().default(""),
	popularity: z.number().default(0),
	runtime: z.number().default(0),
	genres: z.array(z.string()).default([]),
});

export type Movie = z.output<typeof Movie>;
