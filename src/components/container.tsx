import { DbClient } from "@tanstack/db";
import { DbProvider } from "@tanstack/react-db";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";

const dbClient = new DbClient();

export default function Container({ children }: { children: ReactNode }) {
	return (
		<DbProvider client={dbClient}>
			{children}
			<Toaster />
		</DbProvider>
	);
}
