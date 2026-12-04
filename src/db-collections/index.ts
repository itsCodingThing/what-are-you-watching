import {
	createCollection,
	createIndexedDB,
	indexedDBCollectionOptions,
} from "@tanstack/react-db";
import { z } from "zod";

const WatchlistSchema = z.object({
	id: z.number(),
	text: z.string(),
	createAt: z.date(),
});

const db = await createIndexedDB({
	name: "what-are-you-watching-app",
	version: 1,
	stores: ["watchlist"],
});

export const watchlist = createCollection(
	indexedDBCollectionOptions({
		db,
		name: "watchlist",
		schema: WatchlistSchema,
		getKey: (item) => item.id,
	}),
);
