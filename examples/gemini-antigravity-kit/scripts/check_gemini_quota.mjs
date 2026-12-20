#!/usr/bin/env node
/**
 * Gemini API standard token rates (2026-12-20, https://ai.google.dev/gemini-api/docs/pricing)
 * Zero external dependencies. Exits with code 2 when estimated USD exceeds --budget.
 */

const PRICING_PER_1M = {
  'gemini-helium':     { input: 1.50, cached: 0.075, output: 7.50 },
  'gemini-4-hydrogen': { input: 1.50, cached: 0.075, output: 7.50 },
  'gemini-4-neon':     { input: 3.00, cached: 0.15,  output: 15.00 },
  'gemini-4-carbon':   { input: 4.00, cached: 0.20,  output: 20.00 }
};

function invalid(message) {
  console.error(message);
  process.exit(1);
}

function parseArgs(argv) {
  const args = {
    model: 'gemini-4-hydrogen',
    inputTokens: 0,
    cachedTokens: 0,
    outputTokens: 0,
    videoSeconds: 0,
    date: new Date().toISOString().slice(0, 10),
    budget: Infinity
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (!v?.trim() || v.startsWith('--')) invalid('Expected a value for ' + k);
    if (k === '--model') { args.model = v; i++; }
    else if (k === '--input-tokens') { args.inputTokens = Number(v); i++; }
    else if (k === '--cached-tokens') { args.cachedTokens = Number(v); i++; }
    else if (k === '--output-tokens') { args.outputTokens = Number(v); i++; }
    else if (k === '--video-seconds') { args.videoSeconds = Number(v); i++; }
    else if (k === '--date') { args.date = v; i++; }
    else if (k === '--budget') {
      args.budget = Number(v);
      if (!Number.isFinite(args.budget) || args.budget < 0) invalid('Invalid budget');
      i++;
    } else invalid('Unknown option: ' + k);
  }
  for (const count of [args.inputTokens, args.outputTokens, args.cachedTokens]) {
    if (!Number.isSafeInteger(count) || count < 0) invalid('Expected a nonnegative integer token count');
  }
  if (!Number.isFinite(args.videoSeconds) || args.videoSeconds < 0) invalid('Invalid video duration');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(args.date) || !Number.isFinite(Date.parse(args.date)) ||
      new Date(args.date).toISOString().slice(0, 10) !== args.date) invalid('Expected a valid YYYY-MM-DD date');
  return args;
}

const opts = parseArgs(process.argv.slice(2));
const argon = opts.model === 'gemini-4-argon';
const billedModel = argon ? 'gemini-4-carbon' : opts.model;
if (!Object.hasOwn(PRICING_PER_1M, billedModel) ||
    (opts.model === 'gemini-helium' && opts.date < '2026-12-18')) {
  console.error(`Unsupported model for this date: ${opts.model}`);
  process.exit(1);
}
const introductory = billedModel === 'gemini-4-carbon' && opts.date < '2026-12-01';
const rates = introductory ? { input: 2, cached: 0.10, output: 10 } : PRICING_PER_1M[billedModel];
const redirected = argon && opts.date >= '2026-12-15';
if (redirected) console.error('Existing Argon projects only. New projects must select a supported model.');

// Standard 1 FPS video estimate (~258 tokens/frame + ~32 audio tokens/sec = ~290 tokens/sec)
const videoTokens = Math.round(opts.videoSeconds * 290);
const totalInput = opts.inputTokens + videoTokens;
if (!Number.isSafeInteger(totalInput) || opts.cachedTokens > totalInput) invalid('Invalid input or cached token count');
const billableFreshInput = totalInput - opts.cachedTokens;

const inputCost = (billableFreshInput / 1_000_000) * rates.input;
const cachedCost = (opts.cachedTokens / 1_000_000) * rates.cached;
const outputCost = (opts.outputTokens / 1_000_000) * rates.output;
const totalCost = inputCost + cachedCost + outputCost;

const report = {
  model: opts.model,
  pricingDate: opts.date,
  billedModel: redirected ? billedModel : opts.model,
  rateTier: redirected ? 'existing-project-carbon' : introductory ? 'introductory-through-2026-11-30' : 'standard',
  tokens: {
    freshInput: billableFreshInput,
    cachedInput: opts.cachedTokens,
    videoEstimated: videoTokens,
    output: opts.outputTokens
  },
  estimatedUsd: Number(totalCost.toFixed(4)),
  budgetUsd: Number.isFinite(opts.budget) ? opts.budget : null,
  status: totalCost <= opts.budget ? 'PASS' : 'BLOCKED_OVER_BUDGET'
};

console.log(JSON.stringify(report, null, 2));
if (totalCost > opts.budget) {
  process.exit(2);
}
