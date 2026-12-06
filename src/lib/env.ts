import { z } from "zod";

const EnvSchema = z.object({
	TMDB_API_KEY: z.string(),
});

export const Env = await EnvSchema.parseAsync(process.env);
