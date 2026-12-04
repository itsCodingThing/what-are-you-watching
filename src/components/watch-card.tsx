import { Image } from "@unpic/react";
import { Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export type WatchItem = {
	id: string;
	title: string;
	poster: string;
	type: "movie" | "series" | "anime";
	year: number;
	rating?: number;
	status: "watching" | "completed" | "planned" | "dropped";
	progress?: number;
	episode?: string;
};

type WatchCardProps = {
	item: WatchItem;
	onClick?: (item: WatchItem) => void;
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

export default function WatchCard({ item, onClick }: WatchCardProps) {
	const status = statusConfig[item.status];

	return (
		<Card
			className="group overflow-hidden border-border/60 bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg cursor-pointer"
			onClick={() => onClick?.(item)}
		>
			{/* Poster */}
			<div className="h-50 relative overflow-hidden bg-muted">
				<Image
					src={item.poster}
					alt={item.title}
					loading="lazy"
					width={400}
					height={300}
					layout="constrained"
					className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
				/>

				{/* Status */}
				<div className="absolute left-2 top-2">
					<Badge variant="secondary" className={status.className}>
						{status.label}
					</Badge>
				</div>

				{/* Rating */}
				{item.rating && (
					<div
						className="absolute bottom-2 right-2 flex items-center
            gap-1 rounded-md bg-black/75 px-2 py-1 text-xs text-white"
					>
						<Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
						{item.rating.toFixed(1)}
					</div>
				)}
			</div>

			{/* Details */}
			<div className="space-y-2 p-3">
				<div className="min-w-0">
					<h3 className="truncate text-sm font-semibold sm:text-base">
						{item.title}
					</h3>

					<p className="text-xs text-muted-foreground capitalize">
						{item.year} · {item.type}
					</p>
				</div>

				{item.episode && (
					<p className="truncate text-xs text-muted-foreground">
						{item.episode}
					</p>
				)}

				{item.progress !== undefined && (
					<div className="space-y-1">
						<Progress value={item.progress} className="h-1.5" />
						<p className="text-[11px] text-muted-foreground">
							{item.progress}% watched
						</p>
					</div>
				)}

				{/* <Button */}
				{/* 	variant="secondary" */}
				{/* 	size="sm" */}
				{/* 	className="w-full gap-2" */}
				{/* 	onClick={(e) => { */}
				{/* 		e.stopPropagation(); */}
				{/* 		onClick?.(item); */}
				{/* 	}} */}
				{/* > */}
				{/* 	<Play className="h-3.5 w-3.5" /> */}
				{/* 	View details */}
				{/* </Button> */}
			</div>
		</Card>
	);
}
