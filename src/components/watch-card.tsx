import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import type { SavedMovie } from "@/db";
import { formatDate } from "@/lib/utils";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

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
		<Card className="overflow-hidden p-0 rounded-xl">
			<CardContent className="p-0 relative group">
				<div className="hidden sm:block space-y-2 p-3 bg-muted/50 h-full w-full transition-opacity duration-300 opacity-0 group-hover:opacity-100 absolute">
					<p className="text-xs text-muted-foreground">
						Added: {formatDate(item.createdAt)}
					</p>
					<Badge variant="secondary" className="font-normal">
						{statusLabels[item.watch_status]}
					</Badge>
				</div>

				<div className="aspect-2/3 bg-muted">
					<img
						src={item.poster}
						alt={`${item.title} poster`}
						className="h-full w-full object-cover"
						loading="lazy"
					/>
				</div>
				<Button
					asChild
					variant="link"
					className="sm:hidden flex justify-center"
				>
					<Link to="/watch/$id" params={{ id: item.source_id }}>
						Visit
					</Link>
				</Button>
			</CardContent>
		</Card>
	);
}
