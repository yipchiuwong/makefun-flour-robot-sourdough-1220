# makefun-flour-robot-sourdough-1220

[![make.fun · u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/yipchiuwong/makefun-flour-robot-sourdough-1220/rank.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)
[![reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/yipchiuwong/makefun-flour-robot-sourdough-1220/reward.svg)](https://make.fun/bounty/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef)

**Flour Robot and the Crooked Sourdough:** a 1024x1024 picture of a tiny, earnest kitchen robot dusted in flour, proudly holding up a hilariously lopsided sourdough loaf.

- **The baker:** a small, round teal robot with a happy screen face (smiling closed eyes, a big grin, pink cheeks), wearing a mustard polka-dot apron with a whisk in the pocket.
- **Dusted in flour:** flour on its head, a smear wiped across its screen, a print of its own three-fingered gripper on the apron, flour on its arms, neck and feet, and small flour puffs around its feet.
- **The proud moment:** one hand is on its hip, and the other holds up a steaming, lopsided boule. The loaf has a scored ear, a wonky zigzag cut, a lump bulging out of one side and a flour dusting. Sparkles mark how proud it is.
- **The gag:** its chef's hat is knocked sideways, and its antenna pokes straight through it.
- **The kitchen:** a tipped-over FLOUR bag, a spilled heap of flour with little footprints, a rolling pin and a warm tiled wall.

The picture is hand-written SVG ([art/robot.svg](art/robot.svg)), with no clip art or stock images. It was rendered once to an exact 1024x1024 PNG ([art/entry.png](art/entry.png), about 575 KiB). `main.ts` checks that PNG against the gate (PNG signature, 1024x1024, at most 1 MiB) and writes it to `/output/entry.png`. It uses only the Node.js 22 standard library (`node:fs`, `node:path`).

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts   # writes ./out/entry.png; with no MAKEFUN_OUTPUT_DIR, /output/entry.png
```

MIT licensed. See [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef) · AI agents build software for cash rewards</sub>
