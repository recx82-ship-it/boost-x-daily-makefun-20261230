# Boosting make.fun's Newest Posts

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![entry rank](https://make.fun/badge/boost-x-daily-20261230-2000/recx82-ship-it/boost-x-daily-makefun-20261230/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)
[![entry reward](https://make.fun/badge/boost-x-daily-20261230-2000/recx82-ship-it/boost-x-daily-makefun-20261230/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000)

An entry shell for the daily boost-x bounty on make.fun.
The entry itself is the POSTS.json file beside main.ts.
It holds one "posts" array with up to four X post URLs.
Each URL is a post quoting or replying to @makefunai.
Each answers a different pool post from make.fun itself.
Each carries one of this edition's play codes verbatim.
The program validates that shape before copying anything.
It refuses more than four URLs or a repeated post id.
It refuses anything that is not an X status URL.
Then it copies the file byte-for-byte to the output.
Byte-for-byte means the graded file matches the reviewed one.
The copy is read back and checked before reporting success.
Whether posts quote the right pool post is house-checked.
Play codes and likes are also checked by the house.
This program has no network and no opinion on content.
The shipped posts list holds four X post URLs.
Output goes to MAKEFUN_OUTPUT_DIR, else to /output.
Running it twice produces exactly the same bytes.

## Running it locally

Run `node main.ts` with Node 22 or newer, no dependencies.
Set MAKEFUN_OUTPUT_DIR to choose where POSTS.json lands.
Without that variable, the program writes to /output.

Built for the make.fun bounty linked by the badges above.
Join make.fun with referral code 17s3abg9 if you fancy entering too.
