# Measurements, 2026-12-02

Produced by `node scripts/measure-all.mjs`. Raw runs: `measurements-2026-12-02.json`.

- Machine: Apple M1 Pro, 32 GB, macOS 15.1.1 (24.1.0)
- Browser: Chromium 151.0.7922.34 (headless, Playwright 1.62.1), viewport 1400x1000
- Build: npm run build, served by vite preview; 5 fresh page loads per figure, median (min to max)
- Run: 2026-12-02T15:56:29.285Z to 2026-12-02T15:57:46.154Z
- Quiet-machine rule: wait while the 1-minute load average is above 4 (poll 30 s, up to 20 min)

## Render time

| Library | Small 1k | Wide 80 cols | Medium 50k | Large 500k | Engine boot |
|---|---|---|---|---|---|
| aggrid | 41.1 ms (41.0 ms to 47.2 ms) | 14.4 ms (14.0 ms to 14.9 ms) | 53 ms (50 ms to 54 ms) | 397 ms (382 ms to 401 ms) |  |
| tanstack | 13.6 ms (13.4 ms to 16.1 ms) | 6.4 ms (6.4 ms to 6.7 ms) | 16.9 ms (16.8 ms to 17.1 ms) | 180 ms (176 ms to 193 ms) |  |
| infinite | 89 ms (88 ms to 100 ms) | 71 ms (70 ms to 76 ms) | 66 ms (65 ms to 70 ms) | 185 ms (180 ms to 254 ms) |  |

## Scroll FPS and sort

FPS is on the large card (500,000 rows); the plain table's is on the 50,000-row card. Dropped frames in brackets.

| Library | FPS large (or 50k) | Dropped | FPS wide (80 cols) | Sort by price at 500k |
|---|---|---|---|---|
| aggrid | 118 (118-119) | 0 (0-0) | 117 (116-117) | 553 ms (545 ms to 601 ms) |
| tanstack | 119 (119-119) | 0 (0-0) | 116 (115-116) | 618 ms (584 ms to 624 ms) |
| infinite | 119 (119-119) | 0 (0-0) | 116 (115-117) | 351 ms (332 ms to 363 ms) |

## Load average (1 minute) seen

| Library | At batch start | Per run, after | Max | Waited | Flagged busy |
|---|---|---|---|---|---|
| aggrid | 3.14 | 2.97, 3.37, 3.34, 3.23, 3.13 | 3.37 | 0 min | no |
| tanstack | 3.13 | 3.12, 3.03, 2.95, 3.03, 3.27 | 3.27 | 0 min | no |
| infinite | 2.9 | 2.83, 2.92, 2.77, 3.32, 3.14 | 3.32 | 0 min | no |

## Notes

- Render times are the harness's own clock (sync part, awaited promise, forced layout), read from each card's badge.
- Large render for the plain table is its capped 100,000 rows; it cannot finish 500,000.
- Sort is one timed sort on a freshly loaded table (untimed reset to file order first), per page load. The earlier figures were the median of 5 sorts inside one page load.
- Perspective's engine boot is reported separately and is not in its render times.
- The Tabulator `height: "100%"` trap is not part of this script (it takes minutes per run).
