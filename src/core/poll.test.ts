import { describe, expect, test } from "bun:test";
import { atBottom, poll } from "./poll";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("poll", () => {
	test("waits for a slow read before the next one", async () => {
		let running = 0;
		let most = 0;
		let reads = 0;
		const stop = poll(async () => {
			most = Math.max(most, ++running);
			await wait(30);
			running--;
			reads++;
		}, 5);
		await wait(400);
		stop();
		expect(most).toBe(1);
		expect(reads).toBeGreaterThan(1);
	});

	test("goes on after a failed read, and stops when asked, even during a read", async () => {
		let reads = 0;
		const stop = poll(async () => {
			reads++;
			await wait(10);
			throw new Error("unreachable");
		}, 5);
		await wait(250);
		stop();
		const at = reads;
		expect(at).toBeGreaterThan(1);
		await wait(250);
		expect(reads).toBe(at);
	});
});

describe("atBottom", () => {
	const box = (scrollTop: number) => ({ scrollTop, clientHeight: 100, scrollHeight: 400 });
	test("holds at the bottom, within a few pixels", () => {
		expect([box(300), box(290), box(200), box(0)].map(atBottom)).toEqual([true, true, false, false]);
	});
});
