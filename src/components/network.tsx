import { WifiIcon, WifiOffIcon } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
	window.addEventListener("online", callback);
	window.addEventListener("offline", callback);
	return () => {
		window.removeEventListener("online", callback);
		window.removeEventListener("offline", callback);
	};
}

function getSnapshot() {
	return navigator.onLine;
}

function getServerSnapshot() {
	return true;
}

export default function NetworkState() {
	const isOnline = useSyncExternalStore(
		subscribe,
		getSnapshot,
		getServerSnapshot,
	);
	const [showBackOnline, setShowBackOnline] = useState(false);
	const wasOfflineRef = useRef(false);

	useEffect(() => {
		if (!isOnline) {
			wasOfflineRef.current = true;
			setShowBackOnline(false);
			return;
		}

		if (wasOfflineRef.current) {
			wasOfflineRef.current = false;
			setShowBackOnline(true);

			const timeout = window.setTimeout(() => {
				setShowBackOnline(false);
			}, 2500);

			return () => {
				window.clearTimeout(timeout);
			};
		}
	}, [isOnline]);

	if (!isOnline) {
		return (
			<div
				role="status"
				aria-live="polite"
				className="flex w-full items-center justify-center gap-2 bg-destructive px-4 py-2 text-center text-sm font-medium text-destructive-foreground"
			>
				<WifiOffIcon className="size-4 shrink-0" aria-hidden="true" />
				<span>You&apos;re offline. Check your internet connection.</span>
			</div>
		);
	}

	if (showBackOnline) {
		return (
			<div
				role="status"
				aria-live="polite"
				className="flex w-full items-center justify-center gap-2 bg-status-watching px-4 py-2 text-center text-sm font-medium text-primary-foreground"
			>
				<WifiIcon className="size-4 shrink-0" aria-hidden="true" />
				<span>Back online.</span>
			</div>
		);
	}

	return null;
}
