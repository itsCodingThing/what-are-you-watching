import { useLiveQuery } from "@tanstack/react-db";
import { createFileRoute, Link } from "@tanstack/react-router";
import { fileOpen, fileSave } from "browser-fs-access";
import { QRCodeCanvas } from "qrcode.react";
import { toast } from "sonner";
import { z } from "zod";
import {
	CloudSync,
	DatabaseIcon,
	DownloadIcon,
	KeyRoundIcon,
	SaveIcon,
	UploadIcon,
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SavedMovie, watchlistCollection } from "@/db";
import { useStorage } from "@/lib/storage";

export const Route = createFileRoute("/user")({
	component: User,
	ssr: false,
});

const BackupWatchItemSchema = SavedMovie.extend({
	createdAt: z.coerce.date(),
});

const BackupFileSchema = z.object({
	version: z.number().optional(),
	exportedAt: z.string().optional(),
	watchlist: z.array(BackupWatchItemSchema),
});

function User() {
	const { storage, setStorage } = useStorage();
	const { data: items } = useLiveQuery({
		query: (q) =>
			q.from({
				watchlist: watchlistCollection,
			}),
	});

	async function handleExport() {
		try {
			const watchlist = await watchlistCollection.utils.exportData();
			const backup = {
				version: 1,
				exportedAt: new Date().toISOString(),
				watchlist,
			};
			const blob = new Blob([JSON.stringify(backup, null, 2)], {
				type: "application/json",
			});

			await fileSave(blob, {
				fileName: "wayw_export.json",
			});
		} catch {
			toast.error("Error: Export");
		}
	}

	async function handleImport() {
		try {
			const file = await fileOpen();
			const parsed = BackupFileSchema.safeParse(JSON.parse(await file.text()));

			if (!parsed.success) {
				return;
			}

			const watchlist = parsed.data.watchlist;

			if (
				items.length > 0 &&
				!window.confirm(
					`Importing this backup will replace your ${items.length} saved ${items.length === 1 ? "title" : "titles"}. Continue?`,
				)
			) {
				return;
			}

			await watchlistCollection.utils.importData(watchlist);
		} catch {
			toast.error("Error: Import");
		}
	}

	return (
		<main className="mx-auto w-full px-4 pb-10 pt-6 sm:w-[70dvw]">
			<nav className="mb-6">
				<Button asChild variant="ghost" size="sm" className="-ml-2">
					<Link to="/">Back</Link>
				</Button>
			</nav>

			<section className="mb-8">
				<p className="eyebrow mb-2">Account</p>
				<h1 className="display-title text-3xl font-bold text-foreground sm:text-4xl">
					Settings
				</h1>
				<p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
					Manage your API key and keep a backup of your watchlist data.
				</p>
			</section>

			<div className="flex flex-col gap-6">
				<Card className="shadow-soft">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<KeyRoundIcon className="size-4 text-kicker" />
							API keys
						</CardTitle>
						<CardDescription>
							Connect to TMDb so you can search for movies and shows.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form
							onSubmit={(event) => {
								event.preventDefault();

								const form = new FormData(event.currentTarget);
								const key = form.get("tmdbApiKey") as string;
								toast.success("Token saved.");
								setStorage({ tmdbApiKey: key });
							}}
						>
							<FieldGroup>
								<Field>
									<FieldLabel htmlFor="tmdb-api-key">TMDb API key</FieldLabel>
									<Input
										id="tmdb-api-key"
										name="tmdbApiKey"
										type="password"
										placeholder="Your TMDb API key"
										autoComplete="off"
										defaultValue={storage.tmdbApiKey}
									/>
									<FieldDescription>
										Find your key in your{" "}
										<a
											href="https://www.themoviedb.org/settings/api"
											target="_blank"
											rel="noreferrer"
										>
											TMDb account settings
										</a>
										. Leave this blank and save to remove the key.
									</FieldDescription>
								</Field>
							</FieldGroup>
							<div className="mt-4 flex flex-wrap items-center gap-3">
								<Button type="submit" size="sm">
									<SaveIcon data-icon="inline-start" />
									Save key
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>

				<Card className="shadow-soft">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<DatabaseIcon className="size-4 text-kicker" />
							Data
						</CardTitle>
						<CardDescription>
							Export a backup of your watchlist or restore one from a file.
						</CardDescription>
					</CardHeader>
					<CardContent className="space-y-4">
						<p className="text-sm text-muted-foreground">
							{items.length === 0
								? "Your watchlist is empty."
								: `${items.length} saved ${items.length === 1 ? "title" : "titles"}.`}
						</p>

						<div className="flex flex-wrap items-center gap-2">
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={handleExport}
							>
								<DownloadIcon data-icon="inline-start" />
								Export data
							</Button>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={() => handleImport()}
							>
								<UploadIcon data-icon="inline-start" />
								Import data
							</Button>
						</div>

						<p className="text-xs leading-5 text-muted-foreground">
							Backups are saved as JSON files. Importing a backup replaces the
							watchlist currently stored in this browser.
						</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader className="flex items-center gap-2">
						<CloudSync className="size-5 text-kicker" />
						<CardTitle>Sync Data</CardTitle>
					</CardHeader>
					<CardContent>
						<QRCodeCanvas value="bps" />
					</CardContent>
				</Card>
			</div>
		</main>
	);
}
