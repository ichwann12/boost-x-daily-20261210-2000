# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261210-2000/ichwann12/boost-x-daily-20261210-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261210-2000/ichwann12/boost-x-daily-20261210-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261210-2000`, $100, closes 12 Dec 2026 03:00 WIB).

## What this is

Up to 4 posts of my own on X, each one a quote of, or a direct reply to, a
different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai),
from one public account, each in words of its own carrying make.fun and/or a
tag of @makefunai plus my make.fun play code. The same account likes each
make.fun post the posts answer.

## Files

- `main.ts` — the entry program (Node 22, standard library only, no network).
  It reads `POSTS.json` from this repository and writes an identical copy to
  the output directory the harness provides (`MAKEFUN_OUTPUT_DIR`, falling
  back to `MAKEFUN_BOT_DIR`, then `/output`). It exits 0 and writes the same
  bytes on every run.
- `POSTS.json` — the list of my X posts for this bounty (placeholder until
  the posts are made).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POSTS.json` to `out/POSTS.json` and finishes with exit code 0.
