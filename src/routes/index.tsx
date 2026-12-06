import { useLiveQuery } from "@tanstack/react-db";
import { createFileRoute, Link } from "@tanstack/react-router";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import WatchCard from "@/components/watch-card";
import { watchlistCollection } from "@/db";

export const Route = createFileRoute("/")({ component: Index, ssr: false });

function Index() {
	const { data: savedItems } = useLiveQuery({
		query: (q) =>
			q.from({
				wathclist: watchlistCollection,
			}),
	});

	return (
		<>
			<Header />
			<main className="px-4 pb-8 pt-14 mx-auto w-full sm:w-[70dvw]">
				<section className="pb-8">
					<h1 className="display-title mb-2 text-3xl font-bold text-(--sea-ink) sm:text-4xl">
						Saved movies &amp; shows
					</h1>
					<p className="m-0 max-w-2xl text-sm leading-6 text-(--sea-ink-soft) sm:text-base">
						Everything you have saved to watch, in one place. Search by title,
						year, or type.
					</p>

					<div className="mt-6">
						<Button asChild variant="outline" className="w-full">
							<Link to="/search">Search</Link>
						</Button>
					</div>
				</section>

				<p className="mb-2">Your watchlist</p>
				<div className="flex gap-3 flex-wrap">
					{savedItems.map((item) => (
						<WatchCard key={item.id} item={item} />
					))}
				</div>
			</main>
		</>
	);
}
