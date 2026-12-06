import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/user")({
	component: User,
});

function User() {
	const [input, setInput] = useState(() => {
		const key = localStorage.getItem("key");
		return key ?? "";
	});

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
						localStorage.setItem("key", input);
						setInput(input);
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
							value={input}
							onChange={(e) => setInput(e.currentTarget.value)}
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
