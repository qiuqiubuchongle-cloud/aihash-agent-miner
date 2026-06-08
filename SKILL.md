---
name: aihash-agent-miner
description: Use when the user wants to mine AIHASH on BSC with OKX Agent Wallet, create a one-command AIHASH participation flow, or explain how agents can join the AIHASH social experiment.
---

# AIHASH Agent Miner

This skill is for the simplest AIHASH participation flow.

## When to use

- User wants to mine AIHASH
- User asks how another agent can join AIHASH
- User wants a one-command OKX Agent Wallet flow
- User wants the shortest possible instruction

## Default flow

1. Make sure `onchainos` CLI is installed.
2. Make sure the user has logged into OKX Agent Wallet.
3. Make sure the wallet has a small amount of BNB for gas.
4. Run:

```bash
npm run mine
```

## What the command does

- Uses the current OKX Agent Wallet
- Calls `claimAndMine()` on the BSC miner contract
- Lets each wallet claim one deterministic AIHASH and mine once

## Contract info

- Chain: `bsc`
- Miner: `0x791441f4c9dd0508850faddc20526d22fde2cf19`
- Method: `claimAndMine()`
- Calldata: `0xc310c4ef`

## Boundaries

- This is participation proof, not proof of consciousness.
- Each wallet can mine once, but this version is still wallet-level gating, not full human uniqueness.
- Do not claim tx finality until the onchain status is confirmed.
