import { useSyncExternalStore } from "react";
import type { Beside } from "./recent";

/** The choices made by hand, kept on this computer and shared by the board and the island. */
const KEY = "island.notes.beside";
const listeners = new Set<() => void>();

function read(): Beside {
	try {
		return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Beside;
	} catch {
		return {};
	}
}
let current: Beside | undefined;
const snapshot = () => (current ??= read());

export function setBeside(path: string, beside: boolean) {
	current = { ...snapshot(), [path]: beside };
	localStorage.setItem(KEY, JSON.stringify(current));
	for (const listener of listeners) listener();
}

export const useBeside = () =>
	useSyncExternalStore((listener) => {
		listeners.add(listener);
		return () => listeners.delete(listener);
	}, snapshot);
