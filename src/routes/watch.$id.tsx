import { eq } from "@tanstack/db";
import { useLiveQuery } from "@tanstack/react-db";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftIcon, CalendarIcon, ClockIcon, PlusIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { type InsertMovie, WatchStatus, watchlistCollection } from "@/db";
import { searchMovieById } from "@/lib/tmdb";

export const Route = createFileRoute("/watch/$id")({
	ssr: false,
	component: Watch,
	loader: async ({ params: { id } }) => {
		return await searchMovieById(id);
	},
});

function formatRuntime(minutes: number | null) {
	if (!minutes) return null;
	const hours = Math.floor(minutes / 60);
	const remaining = minutes % 60;
	if (!hours) return `${remaining}m`;
	if (!remaining) return `${hours}h`;
	return `${hours}h ${remaining}m`;
}

function Watch() {
	const data = Route.useLoaderData();
	const { data: savedData } = useLiveQuery({
		query: (q) =>
			q
				.from({ watchlist: watchlistCollection })
				.where(({ watchlist }) => eq(watchlist.source_id, data.id.toString()))
				.findOne(),
	});
	const { mutate } = useMutation({
		mutationFn: async (result: InsertMovie) => {
			const tx = watchlistCollection.insert(result);
			await tx.when("settled");
		},
	});

	const year = data.release_date?.slice(0, 4) ?? null;
	const runtime = formatRuntime(data.runtime);
	const isSaved = savedData ? true : false;

	return (
		<main className="mx-auto w-full px-4 pb-10 pt-6 sm:w-[70dvw]">
			<nav className="mb-5">
				<Button asChild variant="ghost" size="sm" className="-ml-2">
					<Link to="/search">
						<ArrowLeftIcon data-icon="inline-start" />
						Back to search
					</Link>
				</Button>
			</nav>

			<section className="overflow-hidden rounded-2xl border border-(--line) bg-card/70 shadow-[0_16px_40px_rgba(23,58,64,0.08)]">
				<div className="relative isolate overflow-hidden border-b border-(--line)">
					{data.backdrop_path ? (
						<img
							src={data.backdrop_path}
							alt=""
							aria-hidden="true"
							className="absolute inset-0 h-full w-full object-cover"
						/>
					) : (
						<div className="absolute inset-0 bg-[linear-gradient(135deg,var(--hero-a),var(--hero-b),transparent)]" />
					)}
					<div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,20,24,0.18),rgba(10,20,24,0.55)_55%,var(--background)_100%)]" />
					<div className="relative px-5 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-14">
						<div className="grid gap-6 md:grid-cols-[minmax(180px,240px)_minmax(0,1fr)] md:items-end md:gap-8">
							<div className="w-[180px] sm:w-[220px] md:w-full">
								<div className="aspect-[2/3] overflow-hidden rounded-xl border border-white/15 bg-muted shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
									{data.poster_path ? (
										<img
											src={data.poster_path}
											alt={`${data.title} poster`}
											className="h-full w-full object-cover"
										/>
									) : (
										<div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted-foreground">
											No poster
										</div>
									)}
								</div>
							</div>

							<div className="min-w-0 text-white md:pb-2">
								<p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-white/75">
									Movie{year ? ` · ${year}` : ""}
								</p>
								<h1 className="max-w-4xl text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
									{data.title}
								</h1>

								<div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/85">
									{data.release_date ? (
										<span className="inline-flex items-center gap-1.5">
											<CalendarIcon className="size-4" aria-hidden="true" />
											{data.release_date}
										</span>
									) : null}
									{runtime ? (
										<span className="inline-flex items-center gap-1.5">
											<ClockIcon className="size-4" aria-hidden="true" />
											{runtime}
										</span>
									) : null}
									{data.status ? <span>{data.status}</span> : null}
								</div>

								<div className="mt-6 flex flex-wrap items-center gap-3">
									{savedData ? (
										<Select
											defaultValue={savedData.watch_status}
											onValueChange={(value: (typeof WatchStatus)[number]) => {
												watchlistCollection.update(savedData.id, (doc) => {
													doc.watch_status = value;
												});
											}}
										>
											<SelectTrigger className="w-45 cursor-pointer">
												<SelectValue placeholder={savedData?.watch_status} />
											</SelectTrigger>
											<SelectContent>
												<SelectGroup>
													{WatchStatus.map((item) => {
														return (
															<SelectItem
																key={item}
																value={item}
																className="cursor-pointer"
															>
																{item}
															</SelectItem>
														);
													})}
												</SelectGroup>
											</SelectContent>
										</Select>
									) : (
										<Button
											className="shadow-sm cursor-pointer"
											disabled={isSaved}
											type="button"
											size="sm"
											onClick={() =>
												mutate({
													source_id: data.id.toString(),
													title: data.title,
													release_date: data.release_date,
													overview: data.overview,
													poster: data.poster_path,
												})
											}
										>
											<PlusIcon data-icon="inline-start" />
											Add to watchlist
										</Button>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_240px]">
					<div className="min-w-0">
						{data.genres.length > 0 ? (
							<div className="mb-6 flex flex-wrap gap-2">
								{data.genres.map((genre) => (
									<Badge
										key={genre.id}
										variant="secondary"
										className="rounded-full px-3 py-1 font-normal"
									>
										{genre.name}
									</Badge>
								))}
							</div>
						) : null}

						<div>
							<h2 className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
								Overview
							</h2>
							<p className="mt-3 max-w-3xl text-base leading-8 text-(--sea-ink-soft)">
								{data.overview || "No overview available for this title."}
							</p>
						</div>
					</div>

					<aside className="grid content-start gap-4 rounded-xl border border-(--line) bg-background/50 p-4 text-sm sm:grid-cols-2 lg:grid-cols-1">
						<div>
							<p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
								Release date
							</p>
							<p className="mt-1 text-foreground">
								{data.release_date || "Unknown"}
							</p>
						</div>
						<div>
							<p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
								Runtime
							</p>
							<p className="mt-1 text-foreground">{runtime || "Unknown"}</p>
						</div>
						<div>
							<p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
								Status
							</p>
							<p className="mt-1 text-foreground">{data.status || "Unknown"}</p>
						</div>
						{data.imdb_id ? (
							<div>
								<p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
									IMDb
								</p>
								<a
									href={`https://www.imdb.com/title/${data.imdb_id}/`}
									target="_blank"
									rel="noreferrer"
									className="mt-1 inline-block text-foreground underline decoration-(--line) underline-offset-4 hover:decoration-current"
								>
									Open on IMDb
								</a>
							</div>
						) : null}
					</aside>
				</div>
			</section>
		</main>
	);
}
