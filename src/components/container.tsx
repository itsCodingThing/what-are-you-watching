import { DbClient } from "@tanstack/db";
import { DbProvider } from "@tanstack/react-db";
import type { ReactNode } from "react";

const dbClient = new DbClient();

export default function Container({ children }: { children: ReactNode }) {
	return <DbProvider client={dbClient}>{children}</DbProvider>;
}
