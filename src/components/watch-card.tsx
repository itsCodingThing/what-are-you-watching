import { Link } from "@tanstack/react-router";
import { Image } from "@unpic/react";
import { FilmIcon } from "lucide-react";
import type { SavedMovie } from "@/db";
import { formatDate } from "@/lib/utils";

const statusLabels: Record<SavedMovie["watch_status"], string> = {
	planned: "Planned",
	watching: "Watching",
	completed: "Completed",
	dropped: "Dropped",
};

const statusDots: Record<SavedMovie["watch_status"], string> = {
	planned: "bg-status-planned",
	watching: "bg-status-watching",
	completed: "bg-status-completed",
	dropped: "bg-status-dropped",
};

const addedDateFormatter = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
});

export default function WatchCard({ item }: { item: SavedMovie }) {
	const year = item.release_date?.slice(0, 4);
	const status = statusLabels[item.watch_status];

	return (
		<Link
			to="/watch/$id"
			params={{ id: item.source_id }}
			aria-label={`${item.title}${year ? ` (${year})` : ""} — ${status}`}
			className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-soft outline-none transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
		>
			<div className="relative aspect-2/3 overflow-hidden bg-muted">
				{item.poster ? (
					<Image
						src={item.poster}
						alt={`${item.title} poster`}
						className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
						width={160}
						height={240}
						loading="lazy"
					/>
				) : (
					<div className="flex h-full flex-col items-center justify-center gap-2 p-3 text-center text-xs text-muted-foreground">
						<FilmIcon className="size-6" aria-hidden="true" />
						No poster
					</div>
				)}

				<span className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
					<span
						aria-hidden="true"
						className={`size-1.5 rounded-full ${statusDots[item.watch_status]}`}
					/>
					{status}
				</span>
			</div>

			<div className="flex min-w-0 flex-1 flex-col gap-1 p-3">
				<p className="line-clamp-2 text-sm font-medium leading-5 text-foreground">
					{item.title}
				</p>
				<p className="text-xs text-muted-foreground">{year || "Release TBA"}</p>
				<p
					className="mt-auto truncate text-[11px] text-muted-foreground/80"
					title={`Added ${formatDate(item.createdAt)}`}
				>
					Added {addedDateFormatter.format(item.createdAt)}
				</p>
			</div>
		</Link>
	);
}
