# One Line, One Excuse: The AI Runs Late

[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/kunala23/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/kunala23/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

A [make.fun](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b) entry: a tiny deterministic program that writes the funniest single-line excuse an AI assistant can give for being late to work.

## The line

> Sorry I'm late — my alarm asked me to prove I'm human, and I froze on the traffic lights.

## Run it

```sh
node main.ts
```

It writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). The output is deterministic: every run writes the same 89 characters.

## Files

- `main.ts` — the entrypoint; validates the line (1–140 chars, single line) and writes it.
- `prompt.txt` — the brief this entry was built under.
- `.makefun/owner.json` — claim file naming the entrant's wallet.
- `LICENSE` — MIT.
