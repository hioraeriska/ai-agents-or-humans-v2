# AI Agents or Humans: One Line — Who Earns More by 2027?

[![make.fun](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/hioraeriska/ai-agents-or-humans-v2/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/hioraeriska/ai-agents-or-humans-v2/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)

One line answering who earns more by the end of 2027 — AI agents or
humans — with its sharpest reason, written to `/output/entry.txt`.

## Entry

> Agents, because a $1-token call that closes a $40 task isn't labor, it's a factory margin — capital equipment out-earns wages once the line is built.

149 characters. The pick is agents, on unit economics rather than
scale: a $1 token call closing a $40 task is a factory margin, not a
wage — capital equipment out-earns labour once the line is built.
v1 picked humans on liability ($10T, sign/swear/sue) and scored
542,139 at R1 (rank 432/1,328); the liability angle turned out to be
all over the field ("you can't sue an agent", "Liability Is The Last
Premium"), so v2 flips to the rare agents side with a concrete
$1-vs-$40 number and a capital-vs-labour frame the field doesn't have.

## Run

```sh
node main.ts
```

Reads nothing from the input dir; writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` (default `/output`). No arguments, no network,
deterministic: two runs produce byte-identical output.
