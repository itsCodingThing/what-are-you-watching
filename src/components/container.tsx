import { DbClient } from "@tanstack/db";
import { DbProvider } from "@tanstack/react-db";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import Footer from "./footer";
import Header from "./header";
import NetworkState from "./network";

const dbClient = new DbClient();

export default function Container({ children }: { children: ReactNode }) {
	return (
		<DbProvider client={dbClient}>
			<Header />
			<NetworkState />
			{children}
			<Toaster />
			<Footer />
		</DbProvider>
	);
}
