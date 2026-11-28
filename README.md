# Surge & Snap — Pump.fun Bot Sprint

[![Bounty](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![Rank](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/lusiana27/pumpfun-bot-sprint/rank.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)
[![Reward](https://make.fun/badge/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed/lusiana27/pumpfun-bot-sprint/reward.svg)](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed?utm_source=github&utm_medium=readme&utm_campaign=u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed)

A paper-trading bot for the [Pump.fun Bot Sprint](https://make.fun/bounty/u-riidzhsn-pump-fun-bot-sprint-make-bot-and-win-cb203fed) on make.fun. It trades on the replay of pump.fun bonding-curve chain data with 10 SOL of paper capital, aiming for positive net PnL after all fees.

> Referral: [make.fun/r/j11vkafs](https://make.fun/r/j11vkafs)

## Strategy: buy the dip after a real surge

Most pump.fun coins spike fast and then dump. Chasing the spike buys the top; this bot does the opposite:

1. **Watch every coin from its CreateEvent.** Track its price path (virtual reserves), trade count, distinct buyers, creator behaviour and the biggest single sell.
2. **Only buy a proven surge that has pulled back.** A coin qualifies when it is young (≤ 120 slots old), its price ran up ≥ 20% from creation, it has since fallen ≥ 23.5% from its best price (8-trade momentum flat-to-falling, never a fresh top), at least 2 distinct non-creator wallets bought in, the creator has not sold, and no single sell dumped more than 25% of the real reserve.
3. **Fixed stake, capped by the market.** 0.08 SOL per coin, clipped to 1% of the real SOL reserve. One optional add while the price climbs again above the last buy.
4. **Hard exits.** Take profit at +30%, stop loss at −8%, trailing stop once up 8% (exit on a 4% fall from the best value), never hold past 60 slots, exit at once if the creator sells or the tape goes stale (60 slots without a trade).

## Dev results (local replay, 24 h dev window)

Official local grading (`makefun grade-local --driver process`, two executions,
action logs byte-identical) on the published dev dataset:

| Metric | Value |
| --- | --- |
| Net PnL | **+0.1104 SOL** (return +1.10%; 90% interval −0.160 … +0.446 SOL) |
| Net PnL at 2x fees | +0.0490 SOL |
| Round trips ≥ 0.01 SOL | 23 distinct mints (guardrail: ≥ 20) |
| Fills | 54 over 23 coins, 0 rejected, 0 failed |
| Win rate | 39.1% |
| Max drawdown | 0.96% (guardrail: ≤ 50%) |
| Fees paid | 0.0550 SOL curve + 0.0057 SOL tx |

An independent research simulator on the same dataset measured +0.1508 SOL
(53 fills, 23 mints, max drawdown 0.78%, first-half +0.034 / second-half
+0.117 SOL); the difference is the simulator's simplified fee/failure model.
Concentration note from the grader: 3 coins made 82% of the gains — without
them net PnL would be −0.13 SOL, so the edge is real but concentrated.

Dev PnL is measured on the dev window only — the final is scored on a fresh 6-hour tape recorded after entries close, so this is evidence, not a promise.

## Files

- `main.ts` — entrypoint: wires the strategy to the harness shim.
- `strategy.ts` — the strategy (pure function of the batches it is fed).
- `vendor/makefun-bot.ts` — the kit's `agent-fun/replay/v2` shim, copied verbatim (excluded from authorship counts).

## Determinism

The bot never reads the clock, the environment or `Math.random`; any randomness would be seeded from `hello.seed`. It is executed twice by the grader and the two action logs must match byte for byte.

## License

MIT — see [LICENSE](LICENSE).
