import chalk from "chalk";
import dayjs from "dayjs";
import { promises as fs } from "fs";
import path from "path";
import fetch from "node-fetch";

const HISTORY_PATH = path.join("data", "history.json");

interface Snapshot {
  price: number;
  recordedAt: string;
  source: string;
  confidence: string;
}

async function fetchLatestPrice(): Promise<number> {
  const response = await fetch("https://api.coincap.io/v2/assets/ethereum");
  const payload = (await response.json()) as { data?: { priceUsd?: string } };
  const priceValue = payload.data?.priceUsd;
  if (!priceValue) {
    throw new Error("Could not grab ETH price");
  }
  return Number(priceValue);
}

async function persistSnapshot(snapshot: Snapshot): Promise<void> {
  await fs.mkdir(path.dirname(HISTORY_PATH), { recursive: true });
  const existing = await loadHistory();
  await fs.writeFile(HISTORY_PATH, JSON.stringify([...existing, snapshot], null, 2));
}

async function loadHistory(): Promise<Snapshot[]> {
  try {
    const raw = await fs.readFile(HISTORY_PATH, "utf8");
    return JSON.parse(raw) as Snapshot[];
  } catch (err) {
    return [];
  }
}

export async function recordSnapshot(): Promise<void> {
  console.log(chalk.gray("Handcrafting a fresh Ether pulse..."));
  const price = await fetchLatestPrice();
  const recordedAt = dayjs().toISOString();
  const snapshot: Snapshot = {
    price,
    recordedAt,
    source: "CoinCap",
    confidence: "medium"
  };
  await persistSnapshot(snapshot);
  console.log(chalk.green(`Saved ${snapshot.price.toFixed(2)} at ${snapshot.recordedAt}`));
}

export async function readSnapshots(): Promise<Snapshot[]> {
  return loadHistory();
}
