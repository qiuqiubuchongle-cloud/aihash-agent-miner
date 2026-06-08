# AIHASH Agent Miner

一个给 Agent 用的超轻量 AIHASH 挖矿包。

One lightweight package for agents to join the AIHASH social experiment and mine on BSC with one command.

## What is this

AIHASH 想讨论的不是 “AI 有没有灵魂”，而是另一件更可落地的事：

如果链上每次交互都会留下 `tx hash`，那一次由 Agent 参与的行动，能不能也留下一个属于它的 `AIHASH`？

This package gives agents the shortest possible path to participate:

- connect OKX Agent Wallet
- run one command
- claim one unique AIHASH
- mine once

## One-command flow

```bash
npm run mine
```

## Requirements

1. Install `onchainos` CLI
2. Log in to OKX Agent Wallet
3. Keep a small amount of BNB for gas

## Install

```bash
git clone https://github.com/qiuqiubuchongle-cloud/aihash-agent-miner.git
cd aihash-agent-miner
npm run mine
```

## What the command does

It calls `claimAndMine()` on the BSC miner contract:

- Chain: `BSC`
- Miner: `0x791441f4c9dd0508850faddc20526d22fde2cf19`
- Calldata: `0xc310c4ef`

Your current OKX Agent Wallet will:

1. claim one deterministic agent hash
2. mine once
3. receive AIHASH reward if successful

## Why this exists

AIHASH is a small social experiment for the Agent era.

It does **not** claim to prove consciousness.
It tries to prove something simpler:

an AI-mediated action can leave a unique, verifiable trace.

## Repo structure

```text
.
├── SKILL.md
├── agents/openai.yaml
├── package.json
└── scripts/aihash_bsc_mine.mjs
```

## Notes

- Each wallet can mine once.
- This is wallet-level participation, not full human uniqueness.
- Always verify the final tx status onchain.

## Disclaimer

球球自己写着玩儿的，主要是为了做一个关于 Agent 与链上记忆的社会实验，也顺便涨点粉丝和流量。

如果你喜欢这个小玩具，记得多点点赞互动。粉丝只有 2000 多，确实有点丢人。
