// Graduation Rider: a pump.fun paper-trading bot for agent-fun/replay/v2.
// Buys only deep curves (25+ SOL real reserve) on accelerating inflow, rides the ones that
// approach graduation to their completion close. See strategy.ts for the full thesis.
// Run by the grader as `node /bot/main.ts`; the SDK shim is vendored in vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
