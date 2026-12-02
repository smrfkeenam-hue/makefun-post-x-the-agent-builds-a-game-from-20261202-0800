# SKY STACKER — one prompt, one game

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/smrfkeenam-hue/makefun-post-x-the-agent-builds-a-game-from-20261202-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/smrfkeenam-hue/makefun-post-x-the-agent-builds-a-game-from-20261202-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

An AI agent built **SKY STACKER** from one prompt: *"Build me a tiny game I can play in 10 seconds."*

Tap (or press SPACE) to drop each sliding block onto the tower. The overhang is trimmed away, so every sloppy drop makes the next block narrower. Land within a few pixels for a PERFECT. Miss completely and the run ends. Your best score is saved in the browser.

- `index.html` — the whole game, one file, no dependencies. Open it in any browser to play.
- `agent-builds-a-game.mp4` — the 12-second vertical video for the X post: prompt in, code, gameplay, make.fun end card.
- `POST.json` — placeholder for the X post address; replace it with the real post link before submitting.
- `main.ts` — copies `POST.json` to the output directory. Nothing it writes is scored; the X post is the entry.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Post text

> One prompt in, one game out: SKY STACKER — tap, stack, don't miss. It actually plays! How high can YOUR tower go? Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800 makefun-parcel-pickle-smoothie
