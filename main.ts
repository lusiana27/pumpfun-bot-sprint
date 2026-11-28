// Surge & Snap — pump.fun replay bot for make.fun (agent-fun/replay/v2).
// Strategy lives in strategy.ts; this file only wires it to the harness shim.
//
// Chosen variant (swept over ~30 parameter sets on the dev window): dip-buyer —
// buy a young coin only after a >=20% run-up from creation followed by a
// >=23.5% pullback from its best price, TP +30% / SL -8% / trailing 8%->4%,
// max hold 60 slots, 0.08 SOL stake. Dev: grade-local net PnL +0.1104 SOL,
// 54 fills over 23 coins, 23 round trips >= 0.01 SOL, win rate 39.1%,
// max drawdown 0.96%, guardrails met, two executions byte-identical.
import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch(state, batch) {
    return strategy.onBatch(state, batch);
  },
  onDone(state, done) {
    console.error(`surge-and-snap done: ${done.reason}, cash ${state.cash} lamports, positions ${state.positions.size}`);
  },
});
