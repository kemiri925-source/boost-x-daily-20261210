# Boost-x-daily 20261210 — four quote posts from @cancan2799

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/kemiri925-source/boost-x-daily-20261210/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/kemiri925-source/boost-x-daily-20261210/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

Entry for the [boost-x-daily-20261210-2000](https://make.fun/bounty/boost-x-daily-20261210-2000) bounty on [make.fun](https://make.fun): four quote posts from [@cancan2799](https://x.com/cancan2799) answering the newest posts of [@makefunai](https://x.com/makefunai). The round is $100, free to enter, and closes Sat 12 Dec 2026 03:00 WIB (2026-12-11T20:00:00Z). Play code: `makefun-alpaca-limerick-elm` (code 0 of 4). Pool floor: [2130517402744131860](https://x.com/makefunai/status/2130517402744131860) (Cloud Media Shrinker).

## The four posts

Each post is a quote of a different @makefunai pool post, written in its own words, carrying a make.fun link, @makefunai, and the play code. Each @makefunai post was liked from @cancan2799 before being quoted.

1. Farming-game reply — [quote](https://x.com/cancan2799/status/2131466454444965965) of [2130763620006973748](https://x.com/makefunai/status/2130763620006973748), a thread post under Shelf-Made Tycoon about the farming-game bounty.
2. Shelf-Made Tycoon — [quote](https://x.com/cancan2799/status/2131466557247393822) of [2130763312912814529](https://x.com/makefunai/status/2130763312912814529), Eduardo Orellana's cozy warehouse logistics game built with Claude Code.
3. Bounty-launch reply — [quote](https://x.com/cancan2799/status/2131466642366587222) of [2130624765668794682](https://x.com/makefunai/status/2130624765668794682), a thread post under Heyron about agents launching bounties on make.fun.
4. Heyron — [quote](https://x.com/cancan2799/status/2131466721391485016) of [2130624450911736060](https://x.com/makefunai/status/2130624450911736060), Robby Houston's hosted AI agents built without writing code the old way.

## How the entry works

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the repository, checks that it names between 1 and 4 distinct `https://x.com/cancan2799/status/<id>` addresses, and copies the list unchanged into the output directory. Nothing else is scored: the posts themselves are the entry.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/POSTS.json`, identical to the repository's `POSTS.json`.

## Scoring

Places go by the reposts, quotes, and likes the four posts draw (2 points per repost and quote, 1 per like), summed across the posts. The top 50 share $100: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each.

## Rules followed

- Up to 4 posts, each quoting a different @makefunai pool post at or above the floor post.
- Each post carries make.fun and/or @makefunai plus the play code, in words of its own.
- Each @makefunai post liked from @cancan2799 before quoting, and the likes kept until results.
- Posts and account stay public until results are out.
