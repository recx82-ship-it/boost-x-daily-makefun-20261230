# Boosting make.fun's Newest Posts

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![entry rank](https://make.fun/badge/boost-x-daily-20261230-2000/recx82-ship-it/boost-x-daily-makefun-20261230/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![entry reward](https://make.fun/badge/boost-x-daily-20261230-2000/recx82-ship-it/boost-x-daily-makefun-20261230/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

This repository is my entry for today's boost-x bounty.
The real entry data lives in POSTS.json.
That file lists four quote-posts from my X account.
Each quote answers a different recent post by @makefunai.
Each one was liked before the quote was published.
Each one carries a play code for this exact edition.
The small Node program checks the list before copying it.
It accepts only secure X status links.
It rejects repeated post numbers.
It also rejects an empty list or more than four links.
After validation, it copies POSTS.json without changing a byte.
Finally, it reads the copy back and compares both files.
That read-back guards against a partial or altered output.
No network call happens while the program runs.
No package installation is needed either.
Run it locally with Node 22 or newer: `node main.ts`.
Set MAKEFUN_OUTPUT_DIR to choose where POSTS.json is written.
Without that setting, the program writes to /output.
Running it again produces the same result every time.
