import ky from "ky";
import { z } from "zod";
import { AppError } from "./error";
import { readStorage } from "./storage";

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
	title: z.string().default(""),
	release_date: z.string().default(""),
	overview: z.string().default(""),
	poster: z.string().default(""),
	popularity: z.number().default(0),
	runtime: z.number().default(0),
	id: z.number(),
	imdb_id: z.string().default(""),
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

const SearchMovieResponse = z.object({
	total_pages: z.number(),
	total_results: z.number(),
	page: z.number(),
	results: z.array(SearchMovieResult).default([]),
});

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

const ExploreMovieResponse = z.object({
	page: z.number(),
	total_pages: z.number(),
	total_results: z.number(),
	results: z
		.array(
			TmdbMovie.pick({
				id: true,
				title: true,
				release_date: true,
				poster_path: true,
			}),
		)
		.default([]),
});

export async function upcomingMovies() {
	const upcomingMovies =
		await tmdbApi("/3/movie/upcoming").json(ExploreMovieResponse);

	return upcomingMovies;
}

export async function popularMovies() {
	const popularMovies =
		await tmdbApi("/3/movie/popular").json(ExploreMovieResponse);

	return popularMovies;
}

export async function trendingMovies() {
	const trendingMovies = await tmdbApi("/3/trending/movie/week").json(
		ExploreMovieResponse,
	);

	return trendingMovies;
}

export async function topRatedMovies() {
	const topRatedMovies =
		await tmdbApi("/3/movie/top_rated").json(ExploreMovieResponse);

	return topRatedMovies;
}

export async function exploreMovies() {
	return {
		upcoming: await upcomingMovies(),
		popular: await popularMovies(),
		trending: await trendingMovies(),
		topRated: await topRatedMovies(),
	};
}
