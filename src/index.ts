/**
 * Entry point for EtherPulse Tracker.
 * This script chooses between recording a snapshot or summarizing a section of history.
 */
import { Command } from "commander";
import { recordSnapshot } from "./snapshot";
import { showHistory } from "./history";

const program = new Command();

program
  .name("etherpulse-tracker")
  .description("Keep tabs on ETH price moments during evenings and weekends.")
  .option("-r, --record", "take a fresh snapshot")
  .option("-h, --history", "print the latest stored movements");

program.action(async (options) => {
  if (options.record) {
    await recordSnapshot();
  } else if (options.history) {
    await showHistory();
  } else {
    console.log("EtherPulse wants instructions. Try --record or --history.");
  }
});

program.parseAsync();
