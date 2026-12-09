import { createId } from "@paralleldrive/cuid2";
import {
	createCollection,
	createIndexedDB,
	indexedDBCollectionOptions,
	useLiveQuery,
} from "@tanstack/react-db";
import { z } from "zod";
import { Movie } from "@/lib/types";

const db = await createIndexedDB({
	name: "what-are-you-watching-app",
	version: 1,
	stores: ["watchlist"],
});

export const WatchStatus = [
	"watching",
	"completed",
	"planned",
	"dropped",
] as const;

export const SavedMovie = z.object({
	...Movie.shape,
	id: z.string().default(() => createId()),
	source_id: z.string(),
	watch_status: z.enum(WatchStatus).default("planned"),
	createdAt: z.date().default(() => new Date()),
});
export type SavedMovie = z.output<typeof SavedMovie>;
export type InsertMovie = z.input<typeof SavedMovie>;

export const watchlistCollection = createCollection(
	indexedDBCollectionOptions({
		db,
		name: "watchlist",
		schema: SavedMovie,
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
