import { expect, test } from 'bun:test';
import { getDueRun } from '../server/util/daily.js';

const at = (day, hour, minute, second = 0) => new Date(2026, 0, day, hour, minute, second);

test("a run is due from its time on, for 15 minutes", () => {
    expect(getDueRun("14:00", at(5, 13, 59, 59))).toBeNull();
    expect(getDueRun("14:00", at(5, 14, 0))).toBe("2026-01-05 14:00");
    expect(getDueRun("14:00", at(5, 14, 14, 59))).toBe("2026-01-05 14:00");
    expect(getDueRun("14:00", at(5, 14, 15))).toBeNull();
});

test("a run made up for after midnight keeps its own day", () => {
    expect(getDueRun("23:55", at(6, 0, 5))).toBe("2026-01-05 23:55");
});

test("without a time it is noon", () => {
    expect(getDueRun("", at(5, 12, 0))).toBe("2026-01-05 12:00");
    expect(getDueRun(undefined, at(5, 14, 0))).toBeNull();
});
