/**
 * Reads now, then again `everyMs` after each answer: a slow read is waited for,
 * so reads never pile up nor answer out of order. Returns what stops it.
 */
export function poll(read: () => Promise<unknown>, everyMs: number) {
	let stopped = false;
	let timer: ReturnType<typeof setTimeout> | undefined;
	const next = async () => {
		try {
			await read();
		} catch {
			// The reader reports its own errors; the next read still happens.
		}
		if (!stopped) timer = setTimeout(next, everyMs);
	};
	next();
	return () => {
		stopped = true;
		clearTimeout(timer);
	};
}

/** How far from the end still counts as reading the end (rounding, zoomed screens). */
const NEAR_PX = 16;

/** Whether a scrolled box shows its end, and so should follow what gets added. */
export const atBottom = (box: { scrollTop: number; scrollHeight: number; clientHeight: number }) =>
	box.scrollHeight - box.scrollTop - box.clientHeight <= NEAR_PX;
