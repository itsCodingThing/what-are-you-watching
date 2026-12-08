import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import type { SavedMovie } from "@/db";
import { formatDate } from "@/lib/utils";
import { Button } from "./ui/button";

type WatchCardProps = {
	item: SavedMovie;
};

const statusLabels: Record<SavedMovie["watch_status"], string> = {
	planned: "Planned",
	watching: "Watching",
	completed: "Completed",
	dropped: "Dropped",
};

export default function WatchCard({ item }: WatchCardProps) {
	return (
		<article className="overflow-hidden rounded-xl border bg-card/60">
			<div className="aspect-2/3 bg-muted">
				<img
					src={item.poster}
					alt={`${item.title} poster`}
					className="h-full w-full object-cover"
					loading="lazy"
				/>
			</div>
			<div className="space-y-2 p-3">
				<h3 className="line-clamp-1 text-sm font-medium text-foreground">
					{item.title}
				</h3>
				<p className="text-xs text-muted-foreground">
					Release: {item.release_date}
				</p>
				<p className="text-xs text-muted-foreground">
					Added: {formatDate(item.createdAt)}
				</p>
				<Badge variant="secondary" className="font-normal">
					{statusLabels[item.watch_status]}
				</Badge>
			</div>
			<Button type="button" className="w-full rounded-t-none" asChild>
				<Link to="/watch/$id" params={{ id: item.source_id }}>
					Visit
				</Link>
			</Button>
		</article>
	);
}
