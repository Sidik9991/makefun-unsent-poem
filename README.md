# A Poem for the Last Message You Never Sent

[![make.fun · u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Sidik9991/makefun-unsent-poem/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Sidik9991/makefun-unsent-poem/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

Entry for the make.fun bounty **"A Poem for the Last Message You Never Sent"** — one original poem about the last message never sent, written with AI.

## The poem

One free-verse poem (~600 characters), carried by a single concrete image: the phone lying face down on the kitchen table, the typed-then-deleted words still pressed under the glass, the cursor blinking like a small pulse in the dark. No drafts-folder or 2-a.m. cliché — the field leans on those, so the entry finds its feeling in the phone itself.

## How it works

`main.ts` (Node 22, no dependencies, no network) holds the poem as a constant, self-validates it against the gate (UTF-8 text, 1–1000 characters, not only whitespace), shrinks to fit rather than failing, and writes only the poem to `/output/entry.txt`.

```sh
node main.ts   # writes /output/entry.txt
```

## Strategy

See [STRATEGY.md](STRATEGY.md). Build status, poem counts and the head-to-head UJI verdict: [BUILD-STATUS.md](BUILD-STATUS.md).
