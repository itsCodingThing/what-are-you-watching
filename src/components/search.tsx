import { useQuery } from "@tanstack/react-query";
import { Image } from "@unpic/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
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

type SearchProps = {
	placeholder?: string;
};

export default function Search({
	placeholder = "Search by title...",
}: SearchProps) {
	const [input, setInput] = useState("");

	return (
		<Dialog>
			<DialogTrigger className="w-full">
				<Input placeholder={placeholder} />
			</DialogTrigger>
			<DialogContent className="h-dvh w-dvh m-0 border-0">
				<DialogHeader>
					<DialogTitle>Search Movies/Shows</DialogTitle>
					<form
						className="relative block w-full max-w-md"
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
					<DialogDescription>
						Trying my best to searching what ever you are looking
					</DialogDescription>
				</DialogHeader>
				<SearchResults query={input} />
			</DialogContent>
		</Dialog>
	);
}

type SearchResultsProps = {
	query: string;
};

function SearchResults({ query }: SearchResultsProps) {
	const { data, isSuccess } = useQuery({
		queryKey: ["search-query", query],
		queryFn: () => searchMovie({ data: { query } }),
		refetchOnMount: false,
	});

	if (isSuccess) {
		return (
			<ItemGroup className="max-h-100 no-scrollbar overflow-y-auto">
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
