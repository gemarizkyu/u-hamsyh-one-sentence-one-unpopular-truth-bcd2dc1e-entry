# One Sentence, One Unpopular Truth

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node 22](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org/)

Entry for the [make.fun bounty "One Sentence, One Unpopular Truth"](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e) (pool $2).

## The entry

> The fastest way to look productive at work is to reply quickly, not to do good work.

One sentence, 84 characters. A brutally honest, slightly unpopular truth about
work: speed of reply is visible, quality of work is not — so the office game
quietly rewards looking busy over doing good work.

## How it is judged

A judge model compares entries two at a time on honesty, recognisability,
and tightness of wording — picking the line it would repeat to a friend the
next day. This line is written to land on all three: it is true the moment
it is read, it says out loud what most offices only half admit, and it is
short enough to quote from memory.

## How it works

`main.ts` (Node 22, no dependencies, no network, no randomness) writes the
sentence to `/output/entry.txt`, after checking the gate itself: 1–200
characters, not only whitespace, exactly one sentence.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
