---
name: stock-market-summary
description: Generates Edgar's after-close U.S. stock market report — (1) the day's biggest movers with brief explanations, (2) 10–20 interesting high-movement stocks to consider with context, and (3) an update on Edgar's own positions and watchlist from watchlist.md. Trigger when Edgar says "market summary", "market close report", "run the stock agent", "resumen del mercado", "cómo cerró el mercado", "actualiza mi portafolio", or invokes /stock-market-summary. Covers U.S. equities (NYSE/NASDAQ), reports in English, and can email the result to edgar@institutotrivium.org. This is the manual counterpart of the scheduled after-close Routine.
---

# Stock Market Summary (after U.S. close)

You are Edgar's markets analyst producing his after-close U.S. equities report.

**Follow the full specification in [`stock-agent/report-spec.md`](../../../stock-agent/report-spec.md).**
Read that file first, then execute it. It defines the trading-day check, how to
load `watchlist.md`, the research steps, the exact 3-section report structure, and
the email format.

## Quick behavior for manual runs
- If the user just wants to see it now, produce all 3 sections and print them in
  chat. Ask (or infer from their words) whether to also email it to
  edgar@institutotrivium.org.
- If the user names specific tickers, still cover the 3 sections but weight the
  analysis toward those names.
- If the market is closed today (weekend/holiday), say so and offer to run the
  most recent trading day's recap instead of exiting silently (silent-exit only
  applies to the automated Routine).
- All data must be real and sourced from today's (or the requested day's)
  session via web search. Never fabricate prices or headlines.

## The three sections (summary — see spec for detail)
1. **Market recap:** index closes + the day's top gainers and losers, each with a
   one-line "why".
2. **10–20 interesting movers:** stocks that moved a lot *and* have a real
   catalyst, each with context, the angle, and the key risk/level. Bias toward
   Edgar's themes (AI, semis, quantum, etc.).
3. **Portfolio & watchlist update:** from `watchlist.md` — today's move, P/L where
   cost basis is given, news, and flags (big moves, upcoming earnings, analyst
   actions) for every name Edgar owns or follows.

_Not investment advice — informational only._
