import { z } from "zod";

export const Movie = z.object({
	title: z.string(),
	release_date: z.string(),
	overview: z.string().default(""),
	poster: z.string(),
	popularity: z.number().default(0),
	status: z.string().default(""),
	runtime: z.number().default(0),
	genres: z.array(z.string()).default([]),
});

export type Movie = z.output<typeof Movie>;
