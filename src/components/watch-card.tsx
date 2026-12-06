import { Image } from "@unpic/react";
import type { SavedWatchItem } from "@/db";
import { cn, formatDate } from "@/lib/utils";
import { Badge } from "./ui/badge";

type WatchCardProps = {
	item: SavedWatchItem;
};

const statusConfig = {
	watching: {
		label: "Watching",
		className: "bg-blue-500/15 text-blue-400",
	},
	completed: {
		label: "Completed",
		className: "bg-green-500/15 text-green-400",
	},
	planned: {
		label: "Plan to Watch",
		className: "bg-yellow-500/15 text-yellow-400",
	},
	dropped: {
		label: "Dropped",
		className: "bg-red-500/15 text-red-400",
	},
};

export default function WatchCard({ item }: WatchCardProps) {
	const status = statusConfig[item.watch_status];

	return (
		<div className="p-0 overflow-hidden max-h-60 w-full sm:w-fit border flex">
			<Image
				src={item.poster}
				alt={item.title}
				loading="lazy"
				width={150}
				height={300}
				layout="constrained"
			/>
			<div className="sm:hidden p-2">
				<Badge className={cn(status.className)}>{status.label}</Badge>
				<h1 className="font-bold my-2">{item.title}</h1>
				<p className="text-xs text-muted-foreground">
					Release: {item.release_date}
				</p>
				<p className="text-xs text-muted-foreground">
					Added: {formatDate(item.createdAt)}
				</p>
			</div>
		</div>
	);
}
