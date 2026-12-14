import { queryOnce } from "@tanstack/db";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@unpic/react";
import { FilmIcon, SearchIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemGroup,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item";
import { watchlistCollection } from "@/db";
import { searchMovie } from "@/lib/tmdb";

export const Route = createFileRoute("/search")({
	component: Search,
	ssr: false,
});

function Search() {
	const [search, setSearch] = useState("");

	return (
		<main className="mx-auto w-full px-4 pb-10 pt-6 sm:w-[70dvw]">
			<section className="mb-8">
				<p className="eyebrow mb-2">Discover</p>
				<h1 className="display-title text-3xl font-bold text-foreground sm:text-4xl">
					Search
				</h1>
				<p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
					Find movies and TV shows to add to your watchlist.
				</p>
			</section>

			<section className="mb-8">
				<form
					className="w-full"
					onSubmit={(e) => {
						e.preventDefault();

						const form = new FormData(e.currentTarget);
						const query = form.get("search") as string;
						if (query) {
							setSearch(query);
						}
					}}
				>
					<Field>
						<ButtonGroup className="w-full">
							<Input
								id="search-input"
								name="search"
								type="search"
								placeholder="Search for a movie or show..."
								autoComplete="off"
								className="h-10"
							/>
							<Button type="submit" className="h-10 cursor-pointer px-4">
								<SearchIcon data-icon="inline-start" />
								Search
							</Button>
						</ButtonGroup>
					</Field>
				</form>
				<p className="mt-3 text-xs text-muted-foreground">
					Try searching by title, like &ldquo;The Grand Escape&rdquo;.
				</p>
			</section>
			<SearchMovie query={search} />
		</main>
	);
}

function SearchMovie({ query }: { query: string }) {
	const { data, isPending, isSuccess, isError, error } = useQuery({
		queryKey: ["search-movie", query],
		queryFn: async () => {
			const searchResults = await searchMovie({ query: query });
			const collectionResults = await queryOnce((q) =>
				q
					.from({ watchlist: watchlistCollection })
					.select(({ watchlist }) => ({ source_id: watchlist.source_id })),
			);

			const results = searchResults.results.map((result) => {
				const exists = collectionResults.find(
					(collRes) => result.id.toString() === collRes.source_id,
				);

				if (exists) {
					return {
						...result,
						saved: true,
					};
				}

				return {
					...result,
					saved: false,
				};
			});

			return {
				...searchResults,
				results,
			};
		},
	});

	if (query.length === 0) {
		return <SearchEmptyState />;
	}

	if (isPending) {
		return <SearchResultsSkeleton />;
	}

	if (isError) {
		return (
			<p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
				{error.message}
			</p>
		);
	}

	if (isSuccess && data.results.length === 0) {
		return <SearchNoResults query={query} />;
	}

	if (isSuccess && data.results.length > 0) {
		return (
			<>
				<section>
					<div className="mb-3 flex items-center justify-between gap-3">
						<h2 className="text-sm font-medium text-foreground">Results</h2>
						<span className="text-xs text-muted-foreground">
							{`${data.results.length} results`}
						</span>
					</div>
				</section>
				<ItemGroup className="gap-2">
					{data.results.map((result) => {
						return (
							<ResultItem
								key={result.id}
								poster_path={result.poster_path}
								saved={result.saved}
								id={result.id.toString()}
								title={result.title}
								release_date={result.release_date}
								overview={result.overview}
							/>
						);
					})}
				</ItemGroup>
			</>
		);
	}

	return <SearchEmptyState />;
}

type ResultItemProps = {
	id: string;
	title: string;
	release_date: string;
	overview: string;
	poster_path: string;
	saved: boolean;
};

function ResultItem(result: ResultItemProps) {
	const [isSaved, setIsSaved] = useState(result.saved);
	const { mutate } = useMutation({
		mutationFn: async () => {
			const tx = watchlistCollection.insert({
				source_id: result.id.toString(),
				title: result.title,
				release_date: result.release_date,
				overview: result.overview,
				poster: result.poster_path,
				watch_status: "planned",
			});

			await tx.when("settled");
		},
		onMutate: () => {
			setIsSaved(true);
		},
		onError: (error) => {
			toast.error(error.message);
			setIsSaved(false);
		},
	});

	return (
		<Item key={result.id} variant="outline" size="sm" className="bg-card/70">
			<ItemMedia variant="image" className="h-20 w-14 rounded-md bg-muted">
				{result.poster_path ? (
					<Image
						src={result.poster_path}
						alt={`${result.title} poster`}
						className="h-full w-full object-cover"
						width={56}
						height={80}
						loading="lazy"
					/>
				) : (
					<div className="flex h-full w-full items-center justify-center text-[10px] text-muted-foreground">
						No image
					</div>
				)}
			</ItemMedia>
			<ItemContent className="min-w-0">
				<div className="flex flex-wrap items-center gap-x-2 gap-y-1">
					<ItemTitle className="text-base">{result.title}</ItemTitle>
					<span className="text-xs text-muted-foreground">
						{result.release_date || "Unknown date"}
					</span>
				</div>
				<ItemDescription className="mt-1 line-clamp-2">
					{result.overview || "No overview available."}
				</ItemDescription>
			</ItemContent>
			<ItemActions className="ml-auto self-center">
				<Button
					className="cursor-pointer"
					type="button"
					size="sm"
					disabled={isSaved}
					onClick={() => {
						mutate();
					}}
				>
					{isSaved ? "Added" : "Add"}
				</Button>
				<Button asChild type="button" variant="secondary" size="sm">
					<Link to="/watch/$id" params={{ id: result.id.toString() }}>
						Visit
					</Link>
				</Button>
			</ItemActions>
		</Item>
	);
}

function SearchResultsSkeleton() {
	return (
		<ItemGroup className="gap-2" aria-label="Loading search results">
			{Array.from({ length: 4 }).map((_) => (
				<Item
					key={crypto.randomUUID()}
					variant="outline"
					size="sm"
					className="bg-card/70"
				>
					<ItemMedia variant="image" className="h-20 w-14 rounded-md bg-muted">
						<div className="h-full w-full animate-pulse bg-muted-foreground/10" />
					</ItemMedia>
					<ItemContent className="min-w-0 gap-2">
						<div className="flex items-center gap-2">
							<div className="h-4 w-40 animate-pulse rounded bg-muted" />
							<div className="h-3 w-16 animate-pulse rounded bg-muted" />
						</div>
						<div className="space-y-2">
							<div className="h-3 w-full animate-pulse rounded bg-muted" />
							<div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
						</div>
					</ItemContent>
					<ItemActions className="ml-auto self-center">
						<div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
					</ItemActions>
				</Item>
			))}
		</ItemGroup>
	);
}

type SearchNoResultsProps = {
	query: string;
};

function SearchNoResults({ query }: SearchNoResultsProps) {
	return (
		<div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-12 text-center">
			<div className="mb-4 flex size-12 items-center justify-center rounded-full bg-secondary text-kicker">
				<SearchIcon className="size-5" />
			</div>
			<h3 className="text-base font-medium text-foreground">
				No results found
			</h3>
			<p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
				We couldn&apos;t find anything for{" "}
				<span className="font-medium text-foreground">
					&ldquo;{query}&rdquo;
				</span>
				. Try a different title or check the spelling.
			</p>
		</div>
	);
}

function SearchEmptyState() {
	return (
		<div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-12 text-center">
			<div className="mb-4 flex size-12 items-center justify-center rounded-full bg-secondary text-kicker">
				<FilmIcon className="size-5" />
			</div>
			<h3 className="text-base font-medium text-foreground">
				Search for something to watch
			</h3>
			<p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
				Movie and TV results will show up here once you start searching.
			</p>
		</div>
	);
}
