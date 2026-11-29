import { describe, expect, test } from "bun:test";
import { aboutNote, besideNotes, type Postit, RECENT_MS } from "./recent";

const note = (path: string, text: string, updated: number, epingle = false): Postit => ({
	path,
	text,
	updated,
	epingle,
	sujets: [],
});

describe("the checklist beside the island", () => {
	const now = RECENT_MS * 10;
	test("by itself, only the latest checklist with something left", () => {
		const notes = [
			note("old", "- [ ] a", now - 2 * RECENT_MS),
			note("done", "- [x] a", now),
			note("plain", "hello", now),
			note("a", "- [ ] a", now - 2000),
			note("b", "- [x] a\n- [ ] b", now - 1000),
		];
		expect(besideNotes(notes, now).map((n) => n.path)).toEqual(["b"]);
	});
	test("notes are put there or taken off by hand, several at once", () => {
		const notes = [note("plain", "hello", 0), note("a", "- [ ] a", now), note("b", "- [ ] b", now - 1)];
		const paths = (chosen: Record<string, boolean>) => besideNotes(notes, now, chosen).map((n) => n.path);
		expect(paths({ plain: true, b: true })).toEqual(["plain", "a", "b"]);
		expect(paths({ a: false })).toEqual([]);
		expect(paths({ a: false, plain: true })).toEqual(["plain"]);
	});
	test("a subject finds its project's session", () => {
		const sessions = [{ title: "claude · BlastWin" }, { title: "claude · paseo-lab" }];
		expect(aboutNote({ ...note("p", "", 0), sujets: ["Paseo Lab"] }, sessions)).toEqual([sessions[1]]);
	});
});
