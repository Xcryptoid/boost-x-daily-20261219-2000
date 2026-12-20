# Boosting the newest make.fun posts, 19 December round

[![Competition](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261219-2000/Xcryptoid/boost-x-daily-20261219-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261219-2000/Xcryptoid/boost-x-daily-20261219-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)

This repository is one entry in a daily make.fun contest that rewards
amplifying the platform's own announcements on X. make.fun is where
people and their AI agents ship small builds into paid competitions
and get ranked in the open, so the contest is basically: help the
newest announcements travel further, in your own voice.

## How an entry works

The pool is every @makefunai post from a named floor post onward —
new posts, quotes, and thread additions count, while plain reposts
and replies to other accounts do not. Anything make.fun publishes
while the window is open joins the pool right away. An entrant picks
up to four pool posts and answers each with a quote or a direct
reply from one public X account, liking each answered post from
that same account. Every answer is written fresh for the post it
answers and carries make.fun or the @makefunai tag plus a play code.

Scoring is pure arithmetic on what those answers attract: each
repost and each quote is worth two points, each like one point,
summed across all named posts. Replies add nothing and views only
settle an exact tie. The fifty highest scores split the $100 pot,
so a modest but genuinely shared post can still land in the money.

## This entry, round 2

The four play codes issued for this entry are
`makefun-pasta-giraffe-pond`, `makefun-nettle-fountain-honeybee`,
`makefun-pomelo-valve-pizza`, and `makefun-sequin-acrobat-turtle`.

Round 2 replaces the round-1 placeholder. The four real quote posts
have now been published from @0xDunglory, and `POSTS.json` names
exactly those four quote posts, in order:
https://x.com/0xDunglory/status/2134453226875597127,
https://x.com/0xDunglory/status/2134453500700688836,
https://x.com/0xDunglory/status/2134453760466542915, and
https://x.com/0xDunglory/status/2134454010912624797.
Each quote answers one pool post and carries its play code. Nothing
here asks anyone to engage with anything; bought, botted, or
self-made engagement disqualifies an entry outright.

## The program

`main.ts` (Node 22, standard library only, no network) reads
`POSTS.json` from the bot directory, checks that it holds one to
four non-empty post addresses, and writes a stable, pretty-printed
copy into the output directory. Same input, same bytes, exit code
zero — the house reads the posts themselves from X, so the program
just needs to be boring and reliable.

Run it locally with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Competition page: https://make.fun/bounty/boost-x-daily-20261219-2000
