import { Link } from "@tanstack/react-router";
import { FilmIcon, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	return (
		<main className="mx-auto flex w-full flex-1 px-4 py-10 sm:w-[70dvw] sm:py-16">
			<section className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center sm:py-20">
				<p className="eyebrow mb-3">404</p>
				<div className="mb-5 flex size-12 items-center justify-center rounded-full bg-secondary text-kicker">
					<FilmIcon className="size-6" aria-hidden="true" />
				</div>
				<h1 className="display-title text-3xl font-bold text-foreground sm:text-4xl">
					This scene is missing
				</h1>
				<p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
					The page you&apos;re looking for isn&apos;t in the reel. It may have
					been moved, or the link might be off.
				</p>
				<div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
					<Button asChild>
						<Link to="/">Go to watchlist</Link>
					</Button>
					<Button asChild variant="outline">
						<Link to="/search">
							<SearchIcon data-icon="inline-start" />
							Search titles
						</Link>
					</Button>
				</div>
			</section>
		</main>
	);
}
