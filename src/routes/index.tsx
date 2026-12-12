import { eq, useLiveQuery } from "@tanstack/react-db";
import { createFileRoute, Link } from "@tanstack/react-router";
import { FilmIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import WatchCard from "@/components/watch-card";
import { WatchStatus, watchlistCollection } from "@/db";

export const Route = createFileRoute("/")({ component: Index, ssr: false });

function Index() {
	return (
		<>
			<Header />
			<main className="mx-auto w-full px-4 pb-10 pt-10 sm:w-[70dvw]">
				<section className="mb-10">
					<p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
						Your library
					</p>
					<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<h1 className="display-title text-3xl font-bold text-(--sea-ink) sm:text-4xl">
								What are you watching?
							</h1>
							<p className="mt-2 max-w-2xl text-sm leading-6 text-(--sea-ink-soft) sm:text-base">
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
	const watchStatus = ["all", ...WatchStatus];
	const [displayStatus, setDisplayStatus] = useState("all");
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

	return (
		<section>
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
				<div>
					<h2 className="text-sm font-medium text-foreground">Watchlist</h2>
					<p className="mt-1 text-xs text-muted-foreground">
						{isLoading
							? "Loading your saved titles..."
							: `${data.length} saved titles`}
					</p>
				</div>

				<ToggleGroup
					className="flex-wrap"
					variant="outline"
					defaultValue="all"
					type="single"
					onValueChange={(value) => {
						setDisplayStatus(value);
					}}
					spacing={2}
					size="lg"
				>
					{watchStatus.map((value) => {
						return (
							<ToggleGroupItem
								className="cursor-pointer text-xl rounded-3xl sm:text-sm sm:rounded-sm"
								key={value}
								value={value}
							>
								{value}
							</ToggleGroupItem>
						);
					})}
				</ToggleGroup>
			</div>

			<Separator className="my-5" />

			{isLoading ? (
				<WatchlistSkeleton />
			) : data.length > 0 ? (
				<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
					{data.map((item) => (
						<WatchCard key={item.id} item={item} />
					))}
				</div>
			) : (
				<WatchlistEmptyState />
			)}
		</section>
	);
}

function WatchlistSkeleton() {
	return (
		<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
			{Array.from({ length: 4 }).map((_) => (
				<div
					key={crypto.randomUUID()}
					className="overflow-hidden rounded-xl border bg-card/60"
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

function WatchlistEmptyState() {
	return (
		<div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card/30 px-6 py-14 text-center">
			<div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
				<FilmIcon className="size-5" />
			</div>
			<h3 className="text-base font-medium text-foreground">
				Your watchlist is empty
			</h3>
			<p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
				Titles you save will appear here. Start by searching for a movie or
				show.
			</p>
			<Button asChild variant="outline" className="mt-5">
				<Link to="/search">Browse titles</Link>
			</Button>
		</div>
	);
}
