#!/usr/bin/env node
import { spawnSync } from "node:child_process";

const MINER_ADDRESS = "0x791441f4c9dd0508850faddc20526d22fde2cf19";
const CLAIM_AND_MINE_SELECTOR = "0xc310c4ef";

function usage() {
  console.log(`AIHASH Agent Miner

Usage:
  npm run mine
  node scripts/aihash_bsc_mine.mjs

What it does:
  - uses your current OKX Agent Wallet
  - calls AIHashMiner.claimAndMine() on BSC
  - each wallet can mine once

Requirements:
  - onchainos CLI installed
  - OKX Agent Wallet already logged in
  - a small amount of BNB for gas
`);
}

function main() {
  const result = spawnSync(
    "onchainos",
    [
      "wallet",
      "contract-call",
      "--chain",
      "bsc",
      "--to",
      MINER_ADDRESS,
      "--input-data",
      CLAIM_AND_MINE_SELECTOR,
      "--biz-type",
      "dapp",
      "--strategy",
      "aihash-mining",
      "--force"
    ],
    { encoding: "utf8" }
  );

  if (result.status !== 0) {
    throw new Error((result.stderr || result.stdout || "AIHASH mining failed").trim());
  }

  const raw = (result.stdout || "").trim();
  if (!raw) {
    console.log(JSON.stringify({ ok: true, message: "AIHASH mining submitted" }, null, 2));
    return;
  }

  try {
    console.log(JSON.stringify(JSON.parse(raw), null, 2));
  } catch {
    console.log(raw);
  }
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  usage();
  process.exit(0);
}

try {
  main();
} catch (error) {
  console.error(
    JSON.stringify(
      {
        ok: false,
        error: error.message || String(error)
      },
      null,
      2
    )
  );
  process.exit(1);
}
