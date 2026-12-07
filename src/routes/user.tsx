import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useStorage } from "@/lib/storage";

export const Route = createFileRoute("/user")({
	component: User,
});

function User() {
	const { storage, setStorage } = useStorage();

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
					if (input && input.length > 0) {
						setStorage({ tmdbApiKey: input });
					}
				}}
			>
				<Field>
					<ButtonGroup>
						<Input
							id="input-button-group"
							placeholder="TMDB api key"
							name="search"
							type="password"
							autoComplete="off"
							defaultValue={storage.tmdbApiKey}
						/>
						<Button type="submit" variant="outline">
							submit
						</Button>
					</ButtonGroup>
				</Field>
			</form>
		</main>
	);
}
