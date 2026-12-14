import {
	type ErrorComponentProps,
	Link,
	useRouter,
} from "@tanstack/react-router";
import { AlertTriangleIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DefaultError({ error, reset }: ErrorComponentProps) {
	const router = useRouter();
	const message =
		error instanceof Error && error.message
			? error.message
			: "Something went wrong while loading this page.";

	return (
		<main className="mx-auto flex w-full flex-1 px-4 py-10 sm:w-[70dvw] sm:py-16">
			<section className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 px-6 py-14 text-center sm:py-20">
				<p className="eyebrow mb-3">Something went wrong</p>
				<div className="mb-5 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
					<AlertTriangleIcon className="size-6" aria-hidden="true" />
				</div>
				<h1 className="display-title text-3xl font-bold text-foreground sm:text-4xl">
					This scene hit a snag
				</h1>
				<p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
					We couldn&apos;t load this page right now. You can try again, or head
					back to your watchlist.
				</p>
				<p
					role="status"
					className="mt-4 max-w-lg rounded-md border border-border bg-muted/60 px-3 py-2 font-mono text-xs text-muted-foreground"
				>
					{message}
				</p>
				<div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
					<Button
						type="button"
						onClick={() => {
							reset();
							router.invalidate();
						}}
					>
						<RotateCcwIcon data-icon="inline-start" />
						Try again
					</Button>
					<Button asChild variant="outline">
						<Link to="/">Go to watchlist</Link>
					</Button>
				</div>
			</section>
		</main>
	);
}
