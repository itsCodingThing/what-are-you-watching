export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-16 border-t border-(--line) px-4 py-8 text-(--sea-ink-soft)">
			<div className="mx-auto flex w-full flex-col items-center gap-4 text-center sm:w-[70dvw] sm:flex-row sm:items-start sm:justify-between sm:text-left">
				<div className="space-y-1">
					<p className="m-0 text-sm font-medium text-(--sea-ink)">
						What are you watching?
					</p>
					<p className="m-0 text-xs">&copy; {year} WAYW</p>
				</div>

				<div className="max-w-md space-y-2 text-xs leading-5">
					<p className="m-0">
						Movie and TV data provided by{" "}
						<a
							href="https://www.themoviedb.org/"
							target="_blank"
							rel="noreferrer"
							className="font-medium text-(--sea-ink) underline decoration-(--line) underline-offset-4 transition hover:decoration-current"
						>
							TMDB
						</a>
						.
					</p>
					<p className="m-0">
						This product uses the TMDB API but is not endorsed or certified by
						TMDB.
					</p>
				</div>
			</div>
		</footer>
	);
}
