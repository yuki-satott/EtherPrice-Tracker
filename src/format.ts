import chalk from "chalk";
import { Snapshot } from "./types";

export function formatSnapshotLine(snapshot: Snapshot, delta: string): string {
  return chalk.white(`· ${snapshot.price.toFixed(2)} USD @ ${snapshot.recordedAt} (${delta})`);
}
