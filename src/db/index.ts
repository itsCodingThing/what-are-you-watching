import { createId } from "@paralleldrive/cuid2";
import {
	createCollection,
	createIndexedDB,
	indexedDBCollectionOptions,
	useLiveQuery,
} from "@tanstack/react-db";
import { z } from "zod";

const db = await createIndexedDB({
	name: "what-are-you-watching-app",
	version: 1,
	stores: ["watchlist"],
});

export const WatchItemSchema = z.object({
	id: z.string().default(() => createId()),
	source_id: z.string(),
	title: z.string(),
	release_date: z.string(),
	overview: z.string(),
	poster: z.string(),
	watch_status: z.enum(["watching", "completed", "planned", "dropped"]),
	createdAt: z.date(),
});
export type SavedWatchItem = z.output<typeof WatchItemSchema>;
export type WatchItemPayload = z.input<typeof WatchItemSchema>;

export const watchlistCollection = createCollection(
	indexedDBCollectionOptions({
		db,
		name: "watchlist",
		schema: WatchItemSchema,
		getKey: (item) => item.id,
	}),
);

export function useWatchlist() {
	return useLiveQuery({
		query: (q) =>
			q.from({
				wathclist: watchlistCollection,
			}),
	});
}
