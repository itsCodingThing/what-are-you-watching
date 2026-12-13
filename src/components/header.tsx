import { Link } from "@tanstack/react-router";
import { atom, useAtom, useSetAtom } from "jotai";
import type { LucideIcon } from "lucide-react";
import { useEffect } from "react";
import {
	FilmIcon,
	MenuIcon,
	SearchIcon,
	SettingsIcon,
	TelescopeIcon,
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import ThemeToggle from "./theme-toggle";

const NavRoutes = ["/", "/search", "/user", "/explore"] as const;
type NavRoute = (typeof NavRoutes)[number];

type NavItem = {
	to: NavRoute;
	label: string;
	icon: LucideIcon;
};

const navItems: NavItem[] = [
	{ to: "/", label: "Watchlist", icon: FilmIcon },
	{ to: "/search", label: "Search", icon: SearchIcon },
	{ to: "/explore", label: "Explore", icon: TelescopeIcon },
	{ to: "/user", label: "Settings", icon: SettingsIcon },
];

const headerStateAtom = atom({
	isVisible: true,
	menuOpen: false,
});

export function HideHeader() {
	const setHeader = useSetAtom(headerStateAtom);

	useEffect(() => {
		setHeader((prev) => {
			return {
				...prev,
				isVisible: false,
			};
		});

		return () => {
			setHeader((prev) => {
				return {
					...prev,
					isVisible: true,
				};
			});
		};
	}, [setHeader]);

	return null;
}

export default function Header() {
	const [header, setHeader] = useAtom(headerStateAtom);

	if (!header.isVisible) {
		return null;
	}

	return (
		<header className="sticky top-0 z-50 border-b border-border bg-(--header-bg) backdrop-blur-lg">
			<div
				aria-hidden="true"
				className="h-px w-full bg-[linear-gradient(90deg,transparent,var(--primary),transparent)] opacity-80"
			/>
			<div className="mx-auto flex w-full items-center gap-3 px-4 py-3 sm:w-[70dvw] sm:py-4">
				<Link
					to="/"
					aria-label="What are you watching — home"
					className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-semibold tracking-[0.18em] text-foreground no-underline shadow-soft backdrop-blur sm:px-4 sm:py-2"
				>
					<span
						aria-hidden="true"
						className="h-2 w-2 animate-pulse rounded-full bg-[linear-gradient(90deg,var(--primary),var(--destructive))]"
					/>
					WAYW
				</Link>

				<div className="ml-auto flex items-center gap-2">
					<nav aria-label="Main" className="hidden items-center gap-1 md:flex">
						{navItems.map((item) => (
							<NavLink key={item.to} item={item} />
						))}
					</nav>

					<div className="ml-1 flex items-center gap-2 md:ml-2">
						<ThemeToggle />

						<Sheet
							open={header.menuOpen}
							onOpenChange={(open) => {
								setHeader((prev) => ({
									...prev,
									menuOpen: open,
								}));
							}}
						>
							<SheetTrigger asChild>
								<Button
									type="button"
									variant="outline"
									size="icon"
									className="md:hidden"
									aria-label="Open navigation menu"
								>
									<MenuIcon />
								</Button>
							</SheetTrigger>
							<SheetContent
								side="right"
								className="w-[min(18rem,85vw)] gap-0 p-0"
							>
								<SheetHeader className="border-b border-border px-5 py-4">
									<SheetTitle className="text-foreground">Menu</SheetTitle>
									<SheetDescription className="sr-only">
										Links to the main pages of What Are You Watching.
									</SheetDescription>
								</SheetHeader>

								<nav aria-label="Mobile" className="flex flex-col gap-1 p-3">
									{navItems.map((item) => (
										<SheetClose asChild key={item.to}>
											<NavLink item={item} mobile />
										</SheetClose>
									))}
								</nav>

								<p className="mt-auto border-t border-border px-5 py-4 text-xs text-muted-foreground">
									Keep track of everything you want to watch.
								</p>
							</SheetContent>
						</Sheet>
					</div>
				</div>
			</div>
		</header>
	);
}

const navLinkClass =
	"flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground data-[status=active]:shadow-xs";

function NavLink({
	item,
	mobile = false,
}: {
	item: NavItem;
	mobile?: boolean;
}) {
	return (
		<Link
			to={item.to as string}
			activeOptions={{ exact: item.to === "/" }}
			className={
				mobile
					? `min-h-11 w-full rounded-lg px-3 py-2 ${navLinkClass}`
					: `rounded-full px-3 py-1.5 ${navLinkClass}`
			}
		>
			<item.icon className="size-4 shrink-0" aria-hidden="true" />
			{item.label}
		</Link>
	);
}
