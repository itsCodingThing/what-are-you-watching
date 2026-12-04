import { createFileRoute } from "@tanstack/react-router";
import Search from "@/components/search";
import type { WatchItem } from "@/components/watch-card";
import WatchCard from "@/components/watch-card";

export const Route = createFileRoute("/")({ component: App });

const items: WatchItem[] = [
	{
		id: "1",
		title: "Breaking Bad",
		poster: "https://picsum.photos/200/300",
		type: "series",
		year: 2008,
		rating: 9.5,
		status: "watching",
		progress: 65,
		episode: "Season 3 · Episode 4",
	},
	{
		id: "2",
		title: "Interstellar",
		poster: "https://picsum.photos/200/300",
		type: "movie",
		year: 2014,
		rating: 8.7,
		status: "completed",
	},
	{
		id: "3",
		title: "Tenet",
		poster: "https://picsum.photos/200/300",
		type: "movie",
		year: 2014,
		rating: 8.7,
		status: "completed",
	},
	{
		id: "4",
		title: "Godzilla",
		poster: "https://picsum.photos/500/300",
		type: "movie",
		year: 2014,
		rating: 8.7,
		status: "completed",
	},
	{
		id: "5",
		title: "Iron Man",
		poster: "https://picsum.photos/200/300",
		type: "movie",
		year: 2014,
		rating: 8.7,
		status: "completed",
	},
];

function App() {
	return (
		<main className="page-wrap px-4 pb-8 pt-14">
			<div className="pb-10">
				<Search />
			</div>
			<div className="grid grid-cols-1 gap-3 sm:grid-cols-4 sm:gap-4">
				{items.map((item) => (
					<WatchCard
						key={item.id}
						item={item}
						onClick={() => {
							console.log(item.id);
						}}
					/>
				))}
			</div>
		</main>
	);
}
