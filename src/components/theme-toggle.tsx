import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useEffect, useState } from "react";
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

function getInitialMode(): ThemeMode {
	if (typeof window === "undefined") {
		return "auto";
	}

	const stored = window.localStorage.getItem("theme");
	if (stored === "light" || stored === "dark" || stored === "auto") {
		return stored;
	}

	return "auto";
}

function applyThemeMode(mode: ThemeMode) {
	const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
	const resolved = mode === "auto" ? (prefersDark ? "dark" : "light") : mode;

	document.documentElement.classList.remove("light", "dark");
	document.documentElement.classList.add(resolved);

	if (mode === "auto") {
		document.documentElement.removeAttribute("data-theme");
	} else {
		document.documentElement.setAttribute("data-theme", mode);
	}

	document.documentElement.style.colorScheme = resolved;
}

export default function ThemeToggle() {
	const [mode, setMode] = useState<ThemeMode>("auto");

	useEffect(() => {
		const initialMode = getInitialMode();
		setMode(initialMode);
		applyThemeMode(initialMode);
	}, []);

	useEffect(() => {
		if (mode !== "auto") {
			return;
		}

		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => applyThemeMode("auto");

		media.addEventListener("change", onChange);
		return () => {
			media.removeEventListener("change", onChange);
		};
	}, [mode]);

	function selectMode(nextMode: ThemeMode) {
		setMode(nextMode);
		applyThemeMode(nextMode);
		window.localStorage.setItem("theme", nextMode);
	}

	return (
		<fieldset className="m-0 flex min-w-0 items-center gap-0.5 rounded-full border border-border bg-card/70 p-0.5 shadow-soft backdrop-blur">
			<legend className="sr-only">Color theme</legend>
			{themeOptions.map((option) => {
				const Icon = option.icon;
				const isActive = mode === option.value;

				return (
					<button
						key={option.value}
						type="button"
						aria-label={option.label}
						aria-pressed={isActive}
						title={option.label}
						onClick={() => selectMode(option.value)}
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
		</fieldset>
	);
}
