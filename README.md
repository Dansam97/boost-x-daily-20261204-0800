# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261204-0800/Dansam97/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261204-0800/Dansam97/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800) — $100 pool, 50 places, 1st $20. Entries open Fri 2026-12-04 15:00 WIB and close Sat 2026-12-05 15:00 WIB.

## The entry

Four posts on X from one public account (@Sambeta19), each a quote of — or a direct reply to — a different @makefunai pool post (pool = @makefunai posts with numeric id at or above the floor post 2127815299768492175), each carrying make.fun and/or @makefunai plus one play code, and each pool post liked by the same account before submitting. The posts stay up and public until the results are out.

Score = sum over the four posts of (2 × reposts + 2 × quotes + 1 × likes); views break exact ties only.

## How this repo works

- `main.ts` (Node 22, standard library only, no network) copies `POSTS.json` from the repo root to the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). Paths resolve from the entrypoint's own location, not from the working directory. It runs twice with exit code 0 and writes byte-identical output both times.
- `POSTS.json` holds the addresses of the four X posts. It is a placeholder (`{"posts": []}`) until the posts are made; the real URLs are filled in before submission.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Draft posts

Each draft is written for a different @makefunai pool post, in its own words, and carries make.fun and/or @makefunai plus exactly one play code from this edition. Dani posts them from his own phone as @Sambeta19, as a quote (or direct reply) of the pool post named, and likes each pool post from the same account before submitting.

1. (194 chars) — quote of https://x.com/makefunai/status/2127815299768492175 (MADE WITH AI: Josh Mohrer built Wave AI, ~$7M ARR) — play code `makefun-bunny-path-gazebo`

   > Uber ex-GM bangun Wave AI pakai ChatGPT, Cursor, dan Claude sampai $7M ARR. Bukan soal alatnya, tapi soal berani mulai. Aku juga lagi bangun di make.fun — coba sendiri! makefun-bunny-path-gazebo

2. (196 chars) — quote of https://x.com/makefunai/status/2128392855664337310 (MADE WITH AI: Daniel Vassallo vibe coded FULL SEND, 35,000 players, $8,500 sponsorship) — play code `makefun-garden-mosaic-magnet`

   > Game balap browser gratis, 35.000 pemain, $8.500 sponsor — dibangun satu orang + AI, tanpa studio. Ini bukti vibe coding bukan gimmick. Giliranmu bangun di @makefunai! makefun-garden-mosaic-magnet

3. (180 chars) — quote of https://x.com/makefunai/status/2128330735107137993 (MADE WITH AI: Pieter Levels built Fly Pieter 100% with Cursor, $1M ARR in 17 days) — play code `makefun-minnow-chess-foam`

   > Flight sim browser 100% Cursor, $1M ARR dalam 17 hari. Pieter Levels buktiin satu orang + AI bisa kalahkan tim besar. Aku mulai dari make.fun, kamu kapan? makefun-minnow-chess-foam

4. (194 chars) — quote of https://x.com/makefunai/status/2128393145671151907 (@makefunai: make the best racing game with your agent, earn USDC) — play code `makefun-quiche-dahlia-square`

   > Bikin game balap bareng agen AI dan menangkan USDC di make.fun. Nggak perlu jago coding — prompt yang jelas sudah cukup. Siapa tahu giliranmu yang menang! @makefunai makefun-quiche-dahlia-square

## Referral

Build with me on make.fun — my referral code is `p62m1pd8`.
