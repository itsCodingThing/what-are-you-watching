import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useStorage } from "@/lib/storage";
import { cn } from "@/lib/utils";

type ThemeMode = "light" | "dark" | "auto";

const themeOptions: {
	value: ThemeMode;
	label: string;
	icon: typeof SunIcon;
}[] = [
	{ value: "light", label: "Light theme", icon: SunIcon },
	{ value: "dark", label: "Dark theme", icon: MoonIcon },
	{ value: "auto", label: "System theme", icon: MonitorIcon },
];

export default function ThemeToggle() {
	const { storage, setStorage } = useStorage();

	useEffect(() => {
		const theme = storage.theme;

		if (theme === "light") {
			document.body.classList.replace("dark", theme);
		}

		if (theme === "dark") {
			document.body.classList.replace("light", theme);
		}

		if (theme === "auto") {
			document.body.classList.remove("light", "dark");

			const system = window.matchMedia("(prefers-color-scheme: dark)");
			const dark = system.matches;

			if (dark) {
				document.body.classList.add("dark");
			} else {
				document.body.classList.add("light");
			}
		}
	}, [storage]);

	return (
		<div className="m-0 flex min-w-0 items-center gap-0.5 rounded-full border border-border bg-card/70 p-0.5 shadow-soft backdrop-blur">
			<legend className="sr-only">Color theme</legend>
			{themeOptions.map((option) => {
				const Icon = option.icon;
				const isActive = storage.theme === option.value;

				return (
					<button
						key={option.value}
						type="button"
						aria-label={option.label}
						aria-pressed={isActive}
						title={option.label}
						onClick={() => {
							setStorage({
								theme: option.value,
							});
						}}
						className={cn(
							"inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
							isActive &&
								"bg-primary text-primary-foreground shadow-sm hover:bg-primary hover:text-primary-foreground",
						)}
					>
						<Icon className="size-4" aria-hidden="true" />
					</button>
				);
			})}
		</div>
	);
}
