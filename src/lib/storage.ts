import { useAtom } from "jotai/react";
import { atomWithStorage } from "jotai/utils";
import { z } from "zod";

export const StorageSchema = z.object({
	tmdbApiKey: z.string().default(""),
	theme: z.enum(["dark", "light", "auto"]).default("auto"),
});

const defaultStorage: z.output<typeof StorageSchema> = {
	tmdbApiKey: "",
	theme: "auto",
};

export const StorageKey = "WAYW_USER";
const storageAtom = atomWithStorage<z.output<typeof StorageSchema>>(
	StorageKey,
	defaultStorage,
);

export const readStorage = () => {
	const value = localStorage.getItem(StorageKey);
	if (!value) {
		return defaultStorage;
	}

	try {
		const obj = JSON.parse(value);
		const result = StorageSchema.safeParse(obj);
		if (!result.success) return defaultStorage;

		return result.data;
	} catch {
		return defaultStorage;
	}
};

export function useStorage() {
	const [storage, setStorage] = useAtom(storageAtom);

	return {
		storage,
		setStorage: (store: z.input<typeof StorageSchema>) => {
			const result = StorageSchema.safeParse(store);
			if (!result.success) {
				return;
			}

			setStorage((prev) => {
				return {
					...prev,
					...store,
				};
			});
		},
	};
}
