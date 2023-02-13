# EtherPulse Tracker

EtherPulse Tracker is a lightweight personal utility that records Ether price snapshots during spare hours and prints concise summaries for reference. The intent is to mimic how a solo developer might track ETH movements over the course of the week, combining fetched data with local caching for quick charts later.

## What it does
- Pulls the latest Ether price from a public API and annotates the result with local metadata (timestamp, source, and confidence level).
- Stores every snapshot to a small history file so I can re-open a project later and review what surprised me earlier.
- Provides a CLI that can summarize the last few captures, replay a day's worth of ticks, or compare a manual price note to the official feed.

## Why it exists
Personal projects should feel like a side task between meals and meetings. EtherPulse takes a similar approach: incremental features, simple scripts, and just enough logging to feel like a journaling bot for crypto curiosity.
