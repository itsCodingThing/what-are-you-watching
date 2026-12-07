import { useAtom } from "jotai/react";
import { atomWithStorage } from "jotai/utils";
import { z } from "zod";

const StorageSchema = z.object({
	tmdbApiKey: z.string(),
});

const StorageKey = "WAYW_USER";
const store = atomWithStorage<z.output<typeof StorageSchema>>(StorageKey, {
	tmdbApiKey: "",
});

export function useStorage() {
	const [storage, setStorage] = useAtom(store);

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
