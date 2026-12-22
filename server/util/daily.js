const DEFAULT_TIME = "12:00";
const MAX_DELAY = 15 * 60 * 1000;

const pad = (n) => String(n).padStart(2, "0");

// Returns the daily run that is due right now, named by its day and time, or null.
// A missed run can still be made up for within MAX_DELAY.
export const getDueRun = (time, now = new Date()) => {
    const [hour, minute] = (time || DEFAULT_TIME).split(":").map(Number);

    for (const daysAgo of [0, 1]) {
        const run = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo, hour, minute);
        const delay = now - run;
        if (delay >= 0 && delay < MAX_DELAY)
            return `${run.getFullYear()}-${pad(run.getMonth() + 1)}-${pad(run.getDate())} ${pad(hour)}:${pad(minute)}`;
    }

    return null;
};
