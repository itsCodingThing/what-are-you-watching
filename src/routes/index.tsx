import { eq, useLiveQuery } from "@tanstack/react-db";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FilmIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import WatchCard from "@/components/watch-card";
import { WatchStatus, watchlistCollection } from "@/db";

export const Route = createFileRoute("/")({ component: Index, ssr: false });

const filterLabels = {
	all: "All",
	watching: "Watching",
	completed: "Completed",
	planned: "Planned",
	dropped: "Dropped",
} as const;
type Filter = keyof typeof filterLabels;

const skeletonKeys = ["one", "two", "three", "four"];

function Index() {
	return (
		<>
			<Header />
			<main className="mx-auto w-full px-4 pb-10 pt-6 sm:w-[70dvw] sm:pt-10">
				<section className="mb-8 sm:mb-10">
					<p className="eyebrow mb-2">Your library</p>
					<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<h1 className="display-title text-3xl font-bold text-foreground sm:text-4xl">
								What are you watching?
							</h1>
							<p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
								Keep track of movies and shows you want to watch, are watching,
								or have finished.
							</p>
						</div>
						<Button asChild className="w-full sm:w-auto">
							<Link to="/search">
								<PlusIcon data-icon="inline-start" />
								Add title
							</Link>
						</Button>
					</div>
				</section>

				<Watchlist />
			</main>
			<Footer />
		</>
	);
}

function Watchlist() {
	const filters = ["all", ...WatchStatus] as const;
	const [displayStatus, setDisplayStatus] = useState<Filter>("all");
	const { data, isLoading } = useLiveQuery({
		query: (q) => {
			const from = q
				.from({
					watchlist: watchlistCollection,
				})
				.orderBy(({ watchlist }) => watchlist.createdAt, "desc");

			if (displayStatus === "all") {
				return from;
			}

			return from.where(({ watchlist }) =>
				eq(watchlist.watch_status, displayStatus),
			);
		},
	});

	const countLabel = data.length === 1 ? "1 title" : `${data.length} titles`;

	return (
		<section>
			<div className="mb-3 flex items-baseline justify-between gap-3">
				<h2 className="display-title text-xl font-semibold tracking-tight text-foreground">
					Watchlist
				</h2>
				<p
					className="shrink-0 text-xs text-muted-foreground"
					aria-live="polite"
				>
					{isLoading ? "Loading..." : countLabel}
				</p>
			</div>

			<div className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
				<ToggleGroup
					aria-label="Filter watchlist by status"
					className="w-max"
					type="single"
					variant="outline"
					size="sm"
					spacing={2}
					value={displayStatus}
					onValueChange={(value) => {
						if (value) {
							setDisplayStatus(value as Filter);
						}
					}}
				>
					{filters.map((value) => (
						<ToggleGroupItem
							key={value}
							value={value}
							className="h-8 cursor-pointer rounded-full px-3 text-xs data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground sm:text-sm"
						>
							{filterLabels[value]}
						</ToggleGroupItem>
					))}
				</ToggleGroup>
			</div>

			<div className="mt-5">
				{isLoading ? (
					<WatchlistSkeleton />
				) : data.length > 0 ? (
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
						{data.map((item) => (
							<WatchCard key={item.id} item={item} />
						))}
					</div>
				) : (
					<WatchlistEmptyState status={displayStatus} />
				)}
			</div>
		</section>
	);
}

function WatchlistSkeleton() {
	return (
		<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
			{skeletonKeys.map((key) => (
				<div
					key={key}
					className="overflow-hidden rounded-xl border border-border bg-card/60"
				>
					<div className="aspect-[2/3] animate-pulse bg-muted" />
					<div className="space-y-2 p-3">
						<div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
						<div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
						<div className="h-5 w-20 animate-pulse rounded-full bg-muted" />
					</div>
				</div>
			))}
		</div>
	);
}

function WatchlistEmptyState({ status }: { status: Filter }) {
	const isFiltered = status !== "all";

	return (
		<div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-12 text-center">
			<div className="mb-4 flex size-11 items-center justify-center rounded-full bg-secondary text-kicker">
				<FilmIcon className="size-5" aria-hidden="true" />
			</div>
			<h3 className="text-base font-medium text-foreground">
				{isFiltered
					? `No ${filterLabels[status].toLowerCase()} titles yet`
					: "Your watchlist is empty"}
			</h3>
			<p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
				{isFiltered
					? "Try a different status or add something new to your watchlist."
					: "Titles you save will appear here. Start by searching for a movie or show."}
			</p>
			<Button asChild variant="outline" className="mt-5">
				<Link to="/search">Browse titles</Link>
			</Button>
		</div>
	);
}
