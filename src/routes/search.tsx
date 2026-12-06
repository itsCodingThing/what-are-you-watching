import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@unpic/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemGroup,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item";
import { watchlistCollection } from "@/db";
import { searchMovie } from "@/lib/tmdb";

export const Route = createFileRoute("/search")({
	component: Search,
	ssr: false,
});

function Search() {
	const [input, setInput] = useState("");

	return (
		<main className="p-1">
			<nav className="w-full mb-1">
				<Button variant="link" size="sm">
					<Link to="/">back</Link>
				</Button>
			</nav>
			<form
				className="w-full mb-2"
				onSubmit={(e) => {
					e.preventDefault();

					const form = new FormData(e.currentTarget);
					const input = form.get("search") as string;
					if (input) {
						setInput(input);
					}
				}}
			>
				<Field>
					<ButtonGroup>
						<Input
							id="input-button-group"
							placeholder="Type to search..."
							name="search"
							autoComplete="off"
						/>
						<Button type="submit" variant="outline">
							Search
						</Button>
					</ButtonGroup>
				</Field>
			</form>
			<SearchResults query={input} />
		</main>
	);
}

type SearchResultsProps = {
	query: string;
};

function SearchResults({ query }: SearchResultsProps) {
	const { data, isSuccess } = useQuery({
		queryKey: ["search-query", query],
		queryFn: () => searchMovie({ query }),
		refetchOnMount: false,
	});

	if (isSuccess) {
		return (
			<ItemGroup>
				{data.results.map((movie) => {
					return (
						<Item key={movie.id} className="mb-1" variant="outline" size="sm">
							<ItemMedia variant="image">
								<Image
									src={movie.poster_path}
									alt={movie.title}
									width={32}
									height={32}
									layout="constrained"
								/>
							</ItemMedia>
							<ItemContent>
								<ItemTitle>{movie.title}</ItemTitle>
								<ItemDescription>{movie.overview}</ItemDescription>
							</ItemContent>
							<ItemActions>
								<Button
									onClick={async () => {
										const tx = watchlistCollection.insert({
											source_id: movie.id.toString(),
											title: movie.title,
											overview: movie.overview,
											poster: movie.poster_path,
											release_date: movie.release_date,
											watch_status: "planned",
											createdAt: new Date(),
										});

										await tx.when("settled");
									}}
								>
									save
								</Button>
							</ItemActions>
						</Item>
					);
				})}
			</ItemGroup>
		);
	}

	return null;
}
