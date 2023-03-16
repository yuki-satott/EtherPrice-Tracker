import { formatSnapshotLine } from "../src/format";
import { Snapshot } from "../src/types";

const sample: Snapshot = {
  price: 1732.42,
  recordedAt: "2023-02-14T08:12:49.123Z",
  source: "CoinCap",
  confidence: "medium"
};

const output = formatSnapshotLine(sample, "a few minutes ago");
console.log(output);
if (!output.includes("1732.42")) {
  throw new Error("formatter dropped the price");
}
