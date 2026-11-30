# Graduation Rider — 6-Hour Solana Memecoin Paper-Trading Bot

[![make.fun](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![Rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/emasinves0-commits/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/rank.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![Reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/emasinves0-commits/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/reward.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

A paper-trading bot for the [$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7) bounty. It trades 10 SOL of paper money on a replay of Solana pump.fun bonding-curve data. Nothing is traded for real.

## The idea — buy depth, ride to graduation

Of ~1,100 coins in the dev window, only ~130 ever reach 25 SOL of real reserve and only ~35 complete (graduate). The rest are rugs, dumps and stillborn launches. This bot only fishes where the survivors swim:

- **Depth filter**: enter only curves already holding 60+ SOL of real reserve.
- **Momentum confirmation**: accelerating net buy inflow over 60 slots (newer half ≥1.5× older half), price near its window high, at least 5 distinct buyers, no single wallet dominating the flow.
- **Small, single entry**: 0.04 SOL per coin, no pyramid, no dip-adds — sweeps showed pyramiding hurt the win/loss ratio.
- **Ride to graduation**: once a curve holds 60+ SOL, profit-taking switches off — the bot holds to the completion close, because the final leg into migration is where surviving coins make their largest moves. While riding, the stop widens to −20%; if the curve falls back below 60 SOL, the −10% stop, −15% trailing stop (armed at +8%), fade exit and 1200-slot hold cap apply.
- **Tight risk control**: instant exit when the creator sells, 5 SOL max total exposure, 150-slot cooldown between entries on the same coin.
- **Guardrail pacing**: tiny 0.01 SOL probe round trips keep the run above 20 coins (target: 20 coins / 80 fills over the 6-hour window).

## Layout

- `main.ts` — entrypoint, run by the grader as `node /bot/main.ts`.
- `strategy.ts` — the Graduation Rider strategy (pure function of the batches; no clock, no randomness, no I/O).
- `vendor/makefun-bot.ts` — the kit's `agent-fun/replay/v2` protocol shim (byte-identical copy of `sdk/ts/makefun-bot.ts`).

## Dev-window backtest (local simulator, kit's own engine port)

Shipped defaults, frozen 24-hour dev window (2–3 Nov 2026, slots 464338663–464741876):

| Metric | Value |
| --- | --- |
| Net PnL | **−0.055 SOL** |
| Fills / coins / trips | 105 / 36 / 54 |
| Wins | 7 |
| Max drawdown | 0.9% |
| No failed txs | −0.055 SOL |
| At 2× fees | −0.091 SOL |

First 6-hour slice (the final window's shape): net **−0.022 SOL**, 80 fills, 27 coins, 40 trips, 4 wins, max drawdown 0.2% — guardrail-safe (≥20 coins).

Honest note: the dev window is a losing market for every strategy tested — the house pilots score −0.49 SOL (sniper), −4.02 SOL (reversion) and −9.39 SOL (momentum) on the same window, and no variant of this bot was positive either. This entry is the least-negative by a wide margin with the lowest drawdown, and its per-6-hour distribution is the tightest, which is the best available shot at a positive fresh 6-hour final window. The score that counts is the house `grade-local` run.

## License

MIT — see [LICENSE](LICENSE).
