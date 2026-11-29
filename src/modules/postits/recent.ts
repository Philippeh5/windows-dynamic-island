import { noteLines } from "./checklist";
import type { Postits } from "./PostitsPanel";

export type Postit = Postits["postits"][number];

/** A checklist stays beside the island this long after its last change (a pinned note: until done). */
export const RECENT_MS = 48 * 3600 * 1000;

/** What was chosen by hand, by note path: beside the island (`true`) or not (`false`). */
export type Beside = Record<string, boolean>;

const open = (n: Postit) => noteLines(n.text).some((l) => l.kind === "box" && !l.done);

/**
 * The notes beside the island: those put there by hand, in the order of the
 * board, plus the latest checklist with something left to do unless it was
 * taken off.
 */
export function besideNotes(notes: Postit[], now: number, chosen: Beside = {}): Postit[] {
	const latest = notes
		.filter((n) => open(n) && (n.epingle || now - (n.updated ?? 0) < RECENT_MS))
		.sort((a, b) => (b.updated ?? 0) - (a.updated ?? 0))[0];
	return notes.filter((n) => chosen[n.path] ?? n === latest);
}

const bare = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** The items named after one of the note's subjects: « Paseo Lab » finds `claude · paseo-lab`. */
export const aboutNote = <T extends { title: string }>(note: Postit, sessions: T[]): T[] => {
	const subjects = note.sujets.map(bare).filter(Boolean);
	return sessions.filter((s) => subjects.some((subject) => bare(s.title).includes(subject)));
};
