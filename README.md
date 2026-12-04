# The World in One Day — Friday 4 December 2026 (Illustrated Edition)

An entry for the make.fun bounty **[Sum up 4 December's world news in one image](https://make.fun/bounty/news-image-20261204)**.

[![Competition](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/wandy90/news-image-20261204-v2/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/wandy90/news-image-20261204-v2/reward.svg)](https://make.fun/bounty/news-image-20261204)

## The image

A broadsheet front page for Friday 4 December 2026. Nine of the day's stories
each get their own engraved-style spot illustration next to the headline:

1. Kyiv struck for a third straight day — Berlin summons Russia's ambassador
2. The 'leaked call' row between London, Paris and Moscow
3. González comes home to Venezuela
4. Houthi strike kills Syrian navy chief
5. NVIDIA chief grilled in the Senate
6. Oil slides as supply swamps fear
7. EU offers Ukraine 90 billion euros
8. Serbia's rulers to boycott election
9. Robot solves Rubik's Cube in 0.081 seconds

The masthead names the day it sums up: **Friday 4 December 2026**.

## How it runs

The finished page ships in this repository as `entry.png` (832×1024 PNG,
158,663 bytes — inside the contest's 1 MiB and 1024×1024 limits). `main.ts`
(Node 22, standard library only) publishes it, byte for byte, to
`entry.png` in the output directory (`MAKEFUN_OUTPUT_DIR`, or `/output` by
default), after checking the file's PNG signature and verifying the copy
matches the shipped bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
