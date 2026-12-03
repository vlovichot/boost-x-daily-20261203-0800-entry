[![make.fun · boost-x-daily-20261203-0800](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/vlovichot/boost-x-daily-20261203-0800-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/vlovichot/boost-x-daily-20261203-0800-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261203-0800)

# Boost make.fun's newest posts on X — entry for 2026-12-03

An entry for make.fun's daily boost bounty
[boost-x-daily-20261203-0800](https://make.fun/bounty/boost-x-daily-20261203-0800):
four quote posts from [@sjwlowic](https://x.com/sjwlowic) on X, each quoting a
different new post by [@makefunai](https://x.com/makefunai), each written in its
own words about the post it answers, carrying make.fun and the play code
`makefun-macaw-quiver-bagel`.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its account on X
is @makefunai.

## The bounty

- Competition: `boost-x-daily-20261203-0800`
- Prize pool: $100, 50 paid places (1st place $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each)
- Opens: 2026-12-03 08:00 UTC (17:00 JST)
- Entries close: **2026-12-04 08:00 UTC** (17:00 JST)
- Results: by 2026-12-18

## The four posts

`POSTS.json` names the four quote posts, all from @sjwlowic, all posted after
the bounty opened. Each one quotes a different @makefunai post from the pool
and each was liked back: @sjwlowic liked every @makefunai post it answers, and
keeps the like until the results are out.

| # | My post | Quotes @makefunai post |
|---|---------|------------------------|
| 1 | https://x.com/sjwlowic/status/2128402338268479601 | https://x.com/makefunai/status/2128392855664337310 |
| 2 | https://x.com/sjwlowic/status/2128403683486654975 | https://x.com/makefunai/status/2128330735107137993 |
| 3 | https://x.com/sjwlowic/status/2128407725885522038 | https://x.com/makefunai/status/2128283798706217384 |
| 4 | https://x.com/sjwlowic/status/2128409393448488999 | https://x.com/makefunai/status/2127815299768492175 |

## Scoring

Places go by the score, highest first:

    score = 2 x the reposts + 2 x the quotes + the likes of all four posts, added up

Each repost and each quote counts 2 and each like 1; the posts' replies are read
and shown and move nothing. The views of all four posts, added up, break an
exact tie on the score, more views first, then the earlier receipt. A post
deleted or no longer public adds 0. The house reads every post once more at the
deadline, and that reading decides the places.

Keep the posts up, the account public and the likes in place until the results
are out.

## The program

`main.ts` (Node 22, standard library only) validates `POSTS.json` — an object
with a `posts` array of 1 to 4 URLs of the form
`https://x.com/<handle>/status/<id>`, all from one X account, no repeated post
id — copies it to the output directory and reads the copy back to confirm it
matches byte for byte. It runs with no network and reads no files outside the
repository.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
