import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@unpic/react";
import {
	CircleAlertIcon,
	FilmIcon,
	RefreshCwIcon,
	TelescopeIcon,
} from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import {
	popularMovies,
	topRatedMovies,
	trendingMovies,
	upcomingMovies,
} from "@/lib/tmdb";

export const Route = createFileRoute("/explore")({
	component: Explore,
	ssr: false,
});

const skeletonSections = ["one", "two", "three"] as const;
const skeletonCards = ["one", "two", "three", "four", "five", "six"] as const;

function Explore() {
	return (
		<main className="mx-auto w-full px-4 pb-10 pt-10 sm:w-[70dvw]">
			<section className="mb-10">
				<p className="eyebrow mb-2">Discover</p>
				<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<h1 className="display-title text-3xl font-bold text-foreground sm:text-4xl">
							Explore movies
						</h1>
						<p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
							Browse what is trending, popular, coming soon and critically
							acclaimed. Tap a poster to see more and add it to your watchlist.
						</p>
					</div>
					<Badge
						variant="outline"
						className="w-fit shrink-0 rounded-full border-border bg-card/70 px-3 py-1 font-normal text-muted-foreground"
					>
						<TelescopeIcon aria-hidden="true" />
						Powered by TMDB
					</Badge>
				</div>
			</section>
			<TrendingSection />
			<PopularSection />
			<TopRatedSection />
			<UpcomingSection />
		</main>
	);
}

function TrendingSection() {
	const { data, isPending, isError, isSuccess } = useQuery({
		queryKey: ["trending-section"],
		queryFn: () => trendingMovies(),
	});

	if (isError) {
		return null;
	}

	if (isPending) {
		return <ExploreSkeleton />;
	}

	if (isSuccess) {
		const movies = data.results;

		if (movies.length === 0) {
			return null;
		}

		return (
			<section aria-labelledby="explore-trending" className="my-4">
				<div className="mb-4 flex items-end justify-between gap-3">
					<div className="min-w-0">
						<h2
							id="explore-trending"
							className="display-title text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
						>
							Trending this week
						</h2>
						<p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
							The movies everyone is watching right now.
						</p>
					</div>
					<div className="flex shrink-0 items-center gap-2">
						<span className="text-[11px] text-muted-foreground sm:hidden">
							Swipe &rarr;
						</span>
						<Badge
							variant="secondary"
							className="hidden rounded-full font-normal sm:inline-flex"
						>
							{movies.length} titles
						</Badge>
					</div>
				</div>

				<MovieCarousel movies={movies} showRank />
			</section>
		);
	}
}

function PopularSection() {
	const { data, isPending, isError, isSuccess } = useQuery({
		queryKey: ["popular-section"],
		queryFn: () => popularMovies(),
	});

	if (isError) {
		return null;
	}

	if (isPending) {
		return <ExploreSkeleton />;
	}

	if (isSuccess) {
		const movies = data.results;
		if (movies.length === 0) {
			return null;
		}

		return (
			<section aria-labelledby="explore-popular" className="my-4">
				<div className="mb-4 flex items-end justify-between gap-3">
					<div className="min-w-0">
						<h2
							id="explore-popular"
							className="display-title text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
						>
							Popular now
						</h2>
						<p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
							The titles getting the most attention today.
						</p>
					</div>
					<div className="flex shrink-0 items-center gap-2">
						<span className="text-[11px] text-muted-foreground sm:hidden">
							Swipe &rarr;
						</span>
						<Badge
							variant="secondary"
							className="hidden rounded-full font-normal sm:inline-flex"
						>
							{movies.length} titles
						</Badge>
					</div>
				</div>

				<MovieCarousel movies={movies} />
			</section>
		);
	}
}

function TopRatedSection() {
	const { data, isPending, isError, isSuccess } = useQuery({
		queryKey: ["top-rated-section"],
		queryFn: () => topRatedMovies(),
	});

	if (isError) {
		return null;
	}

	if (isPending) {
		return <ExploreSkeleton />;
	}

	if (isSuccess) {
		const movies = data.results;

		if (movies.length === 0) {
			return null;
		}

		return (
			<section aria-labelledby="explore-top-rated" className="my-4">
				<div className="mb-4 flex items-end justify-between gap-3">
					<div className="min-w-0">
						<h2
							id="explore-top-rated"
							className="display-title text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
						>
							Top rated
						</h2>
						<p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
							Highly rated movies worth adding to your list.
						</p>
					</div>
					<div className="flex shrink-0 items-center gap-2">
						<span className="text-[11px] text-muted-foreground sm:hidden">
							Swipe &rarr;
						</span>
						<Badge
							variant="secondary"
							className="hidden rounded-full font-normal sm:inline-flex"
						>
							{movies.length} titles
						</Badge>
					</div>
				</div>

				<MovieCarousel movies={movies} />
			</section>
		);
	}
}

function UpcomingSection() {
	const { data, isPending, isError, isSuccess } = useQuery({
		queryKey: ["upcoming-section"],
		queryFn: () => upcomingMovies(),
	});

	if (isError) {
		return null;
	}

	if (isPending) {
		return <ExploreSkeleton />;
	}

	if (isSuccess) {
		const movies = data.results;

		if (movies.length === 0) {
			return null;
		}

		return (
			<section aria-labelledby="explore-upcoming" className="my-4">
				<div className="mb-4 flex items-end justify-between gap-3">
					<div className="min-w-0">
						<h2
							id="explore-upcoming"
							className="display-title text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
						>
							Coming soon
						</h2>
						<p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">
							Upcoming releases to keep an eye on.
						</p>
					</div>
					<div className="flex shrink-0 items-center gap-2">
						<span className="text-[11px] text-muted-foreground sm:hidden">
							Swipe &rarr;
						</span>
						<Badge
							variant="secondary"
							className="hidden rounded-full font-normal sm:inline-flex"
						>
							{movies.length} titles
						</Badge>
					</div>
				</div>

				<MovieCarousel movies={movies} />
			</section>
		);
	}
}

type ExploreMovie = {
	id: number;
	title: string;
	release_date: string;
	poster_path: string;
};

function MovieCarousel({
	movies,
	showRank = false,
}: {
	movies: ExploreMovie[];
	showRank?: boolean;
}) {
	return (
		<Carousel opts={{ align: "start" }}>
			<CarouselContent className="-ml-3 sm:-ml-4">
				{movies.map((movie, index) => {
					const rank = showRank ? index + 1 : undefined;
					const year = movie.release_date?.slice(0, 4);

					return (
						<CarouselItem
							key={movie.id}
							className="basis-32 pl-3 sm:basis-40 sm:pl-4"
						>
							<Link
								to="/watch/$id"
								params={{ id: movie.id.toString() }}
								aria-label={`${movie.title}${year ? ` (${year})` : ""}`}
								className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
							>
								<div className="relative aspect-2/3 overflow-hidden rounded-xl border border-border bg-muted shadow-soft transition-shadow duration-200 group-hover:shadow-lift">
									{movie.poster_path ? (
										<Image
											src={movie.poster_path}
											alt={`${movie.title} poster`}
											className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
											width={160}
											height={240}
											loading="lazy"
										/>
									) : (
										<div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,var(--hero-a),var(--hero-b))] p-3 text-center text-[11px] text-muted-foreground">
											<FilmIcon className="size-6" aria-hidden="true" />
											<span>No poster</span>
										</div>
									)}

									{rank !== undefined ? (
										<span className="absolute left-2 top-2 inline-flex size-6 items-center justify-center rounded-full border border-white/25 bg-black/65 text-[11px] font-semibold text-primary shadow-sm backdrop-blur-sm">
											{rank}
										</span>
									) : null}

									<span className="absolute inset-x-0 bottom-0 hidden bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.8))] px-3 pb-3 pt-8 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block">
										View details
									</span>
								</div>
								<p className="mt-2 line-clamp-2 text-sm font-medium leading-5 text-foreground transition-colors group-hover:text-primary">
									{movie.title}
								</p>
								<p className="mt-0.5 text-xs text-muted-foreground">
									{year || "Release TBA"}
								</p>
							</Link>
						</CarouselItem>
					);
				})}
			</CarouselContent>
			<CarouselPrevious className="hidden sm:inline-flex" />
			<CarouselNext className="hidden sm:inline-flex" />
		</Carousel>
	);
}

function ExploreSkeleton() {
	return (
		<div
			className="flex flex-col gap-10 sm:gap-12"
			role="status"
			aria-label="Loading explore movies"
		>
			{skeletonSections.map((section) => (
				<section key={section}>
					<div className="mb-4 space-y-2">
						<div className="h-5 w-40 animate-pulse rounded bg-muted" />
						<div className="h-3 w-56 max-w-full animate-pulse rounded bg-muted" />
					</div>
					<div className="no-scrollbar -mx-4 flex gap-3 overflow-hidden px-4 pb-2 sm:mx-0 sm:gap-4 sm:px-0">
						{skeletonCards.map((card) => (
							<div key={card} className="w-32 shrink-0 sm:w-40">
								<div className="aspect-2/3 animate-pulse rounded-xl bg-muted" />
								<div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-muted" />
								<div className="mt-1.5 h-3 w-1/3 animate-pulse rounded bg-muted" />
							</div>
						))}
					</div>
				</section>
			))}
			<span className="sr-only">Loading explore movies...</span>
		</div>
	);
}

type ExploreErrorProps = {
	message: string;
	isRetrying: boolean;
	onRetry: () => void;
};

function ExploreError({ message, isRetrying, onRetry }: ExploreErrorProps) {
	return (
		<div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center">
			<div className="mb-4 flex size-12 items-center justify-center rounded-full bg-secondary text-kicker">
				<CircleAlertIcon className="size-5" aria-hidden="true" />
			</div>
			<h2 className="text-base font-medium text-foreground">
				We couldn&apos;t load explore
			</h2>
			<p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
				{message ||
					"Something went wrong while loading movies. Please try again."}
			</p>
			<div className="mt-5 flex flex-col gap-2 sm:flex-row">
				<Button
					type="button"
					variant="outline"
					className="cursor-pointer"
					disabled={isRetrying}
					onClick={onRetry}
				>
					<RefreshCwIcon
						data-icon="inline-start"
						className={isRetrying ? "animate-spin" : undefined}
					/>
					{isRetrying ? "Trying again..." : "Try again"}
				</Button>
				<Button asChild variant="ghost">
					<Link to="/user">API settings</Link>
				</Button>
			</div>
		</div>
	);
}

function ExploreEmpty() {
	return (
		<div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center">
			<div className="mb-4 flex size-12 items-center justify-center rounded-full bg-secondary text-kicker">
				<FilmIcon className="size-5" aria-hidden="true" />
			</div>
			<h2 className="text-base font-medium text-foreground">
				No movies available
			</h2>
			<p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
				TMDB did not return any titles right now. Check back later or search for
				a specific movie.
			</p>
			<Button asChild variant="outline" className="mt-5">
				<Link to="/search">Search movies</Link>
			</Button>
		</div>
	);
}
