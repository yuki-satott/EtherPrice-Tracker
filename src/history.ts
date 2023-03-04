import chalk from "chalk";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { readSnapshots } from "./snapshot";
import { formatSnapshotLine } from "./format";

dayjs.extend(relativeTime);

export async function showHistory(): Promise<void> {
  const snapshots = await readSnapshots();
  if (!snapshots.length) {
    console.log(chalk.yellow("No EtherPulse data yet. Run with --record to capture one."));
    return;
  }

  const recent = snapshots.slice(-5).reverse();
  console.log(chalk.blueBright("Recent EtherPulse captures:"));
  recent.forEach((snapshot) => {
    const delta = dayjs(snapshot.recordedAt).fromNow();
    console.log(formatSnapshotLine(snapshot, delta));
  });
}
