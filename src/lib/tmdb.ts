import ky from "ky";
import { z } from "zod";

const baseUrl = "https://api.themoviedb.org";
const posterImageUrl = "https://image.tmdb.org/t/p/w500";
const backdropImageUrl = "https://image.tmdb.org/t/p/w1280";

const tmdbApi = ky.create({
	baseUrl: baseUrl,
	hooks: {
		beforeRequest: [
			({ request }) => {
				const value = localStorage.getItem("key");
				const bearer = `Bearer ${value}`;

				request.headers.set("Authorization", bearer);
			},
		],
	},
});

const SearchMovieQuery = z.object({
	query: z.string().min(1, "provide query to search"),
});

const SearchMovieResult = z.object({
	id: z.number(),
	title: z.string(),
	release_date: z.string(),
	overview: z.string(),
	poster_path: z
		.string()
		.nullable()
		.transform((path) => (path ? `${posterImageUrl}${path}` : null)),
});
export type SearchMovieResult = z.output<typeof SearchMovieResult>;

const SearchMovieResponse = z.object({
	total_pages: z.number(),
	total_results: z.number(),
	page: z.number(),
	results: z.array(SearchMovieResult),
});
export type SearchMovieResponse = z.output<typeof SearchMovieResponse>;

export async function searchMovie(payload: z.input<typeof SearchMovieQuery>) {
	return await tmdbApi("/3/search/movie", {
		method: "get",
		searchParams: payload,
	}).json(SearchMovieResponse);
}

const SearchMovieByIdResponse = z.object({
	id: z.number(),
	imdb_id: z.string().nullable(),
	title: z.string(),
	release_date: z.string().nullable(),
	overview: z.string().nullable(),
	poster_path: z
		.string()
		.nullable()
		.transform((path) => (path ? `${posterImageUrl}${path}` : null)),
	backdrop_path: z
		.string()
		.nullable()
		.transform((path) => (path ? `${backdropImageUrl}${path}` : null)),
	popularity: z.number().nullable(),
	status: z.string().nullable(),
	runtime: z.number().nullable(),
	genres: z
		.array(
			z.object({
				id: z.number(),
				name: z.string(),
			}),
		)
		.default([]),
});

export async function searchMovieById(id: string) {
	return await tmdbApi(`/3/movie/${id}`, {
		method: "get",
	}).json(SearchMovieByIdResponse);
}
