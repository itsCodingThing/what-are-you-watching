import ky, { SchemaValidationError } from "ky";
import { z } from "zod";
import { AppError } from "./error";
import { readStorage } from "./storage";
import { Movie } from "./types";

const baseUrl = "https://api.themoviedb.org";
const posterImageUrl = "https://image.tmdb.org/t/p/w500";
const backdropImageUrl = "https://image.tmdb.org/t/p/w1280";

const tmdbApi = ky.create({
	baseUrl: baseUrl,
	hooks: {
		beforeRequest: [
			({ request }) => {
				const storage = readStorage();
				if (storage.tmdbApiKey.length === 0) {
					throw new AppError({
						name: "AuthTokenError",
						message: "need tmdb api token",
					});
				}

				const bearer = `Bearer ${storage.tmdbApiKey}`;
				request.headers.set("Authorization", bearer);
			},
		],
		beforeError: [
			({ error }) => {
				return error;
			},
		],
	},
});

const TmdbMovie = z.object({
	...Movie.omit({ poster: true, genres: true }).shape,
	id: z.number(),
	imdb_id: z.string(),
	poster_path: z
		.string()
		.default("")
		.nullish()
		.transform((path) => `${posterImageUrl}${path}`),
	backdrop_path: z
		.string()
		.default("")
		.nullish()
		.transform((path) => `${backdropImageUrl}${path}`),
	genres: z
		.array(
			z.object({
				id: z.number(),
				name: z.string(),
			}),
		)
		.default([]),
});
export type TmdbMovie = z.output<typeof TmdbMovie>;

const SearchMovieQuery = z.object({
	query: z.string().min(1, "provide query to search"),
});

const SearchMovieResult = TmdbMovie.pick({
	id: true,
	title: true,
	overview: true,
	release_date: true,
	poster_path: true,
});
export type SearchMovieResult = z.output<typeof SearchMovieResult>;

const SearchMovieResponse = z.object({
	total_pages: z.number(),
	total_results: z.number(),
	page: z.number(),
	results: z.array(SearchMovieResult).default([]),
});
export type SearchMovieResponse = z.output<typeof SearchMovieResponse>;

export async function searchMovie(payload: z.input<typeof SearchMovieQuery>) {
	return await tmdbApi("/3/search/movie", {
		method: "get",
		searchParams: payload,
	}).json(SearchMovieResponse);
}

const SearchMovieByIdResponse = TmdbMovie;
export async function searchMovieById(id: string) {
	return await tmdbApi(`/3/movie/${id}`, {
		method: "get",
	}).json(SearchMovieByIdResponse);
}
