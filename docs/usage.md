# Usage Notes

1. Install dependencies via `npm install` so the TypeScript tooling is wired up.
2. Record a fresh snapshot in the evenings with `npm run record`. That hits the CoinCap feed and appends to `data/history.json`.
3. Review the last handful of entries with `npm run history`; it prints the latest captures with relative timestamps.
4. The `start` script defaults to printing guidance for the CLI, so you can run `npm start` and follow the prompts when you are in mellow mode.
