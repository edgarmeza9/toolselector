# toolselector

AI tool selector — and home of the **Daily U.S. Market After-Close Agent**.

## 📈 Daily Market After-Close Agent

An agent that runs automatically every weekday **after the U.S. market closes**
(only on real trading days — it skips weekends and holidays) and emails Edgar a
report with three parts:

1. **Market recap** — how the indices closed and the day's biggest gainers and
   losers, each with a one-line explanation of *why* it moved.
2. **10–20 interesting movers** — stocks that moved a lot *and* have a real
   catalyst, with context, the angle, and the key risk/level. Biased toward
   Edgar's themes (AI, semiconductors, quantum, etc.).
3. **Portfolio & watchlist update** — a read on every stock Edgar owns or
   follows: today's move, unrealized P/L (where cost basis is given), news, and
   flags (big moves, upcoming earnings, analyst actions).

- **Market:** U.S. equities (NYSE / NASDAQ)
- **Delivery:** email to `edgar@institutotrivium.org` (Gmail)
- **Language:** English
- **Schedule:** Mon–Fri, ~5:30pm U.S. Eastern (after the 4:00pm close). The agent
  verifies a session actually happened; on a holiday it exits silently (no email).
- **Not investment advice** — every report is informational only.

### Files

| File | Purpose |
|------|---------|
| [`watchlist.md`](./watchlist.md) | **Your portfolio + tickers you follow.** This is the file you feed and keep updated. |
| [`stock-agent/report-spec.md`](./stock-agent/report-spec.md) | The full specification the agent follows (the "brain"). |
| [`.claude/skills/stock-market-summary/SKILL.md`](./.claude/skills/stock-market-summary/SKILL.md) | Skill to run the report manually with `/stock-market-summary`. |

### How to update your watchlist (this is the part you "feed")

Edit [`watchlist.md`](./watchlist.md) whenever your holdings or tracked tickers
change. Two easy ways:

- **Ask Claude** in any session: *"add TSLA to my watchlist"*, *"I bought 100
  NVDA at $120"*, *"close my AAPL position"*, *"I now care about cybersecurity
  stocks too"* — Claude edits `watchlist.md` and pushes it.
- **Edit on GitHub** directly: open `watchlist.md`, fill in the **Positions** and
  **Watchlist** tables (and optional **Themes**), commit.

The scheduled agent reads the latest `watchlist.md` from this branch on every run,
so your changes take effect the next trading day automatically.

### Run it manually

In a session with this repo, type `/stock-market-summary` (or ask for a "market
close report"). It produces the same 3-section report on demand and can email it
or just print it in chat.

### Changing the schedule or delivery

The recurring run is a Claude **Routine** (scheduled trigger) that fires weekdays
after the close and spins up a fresh session to generate and email the report.
To change the time, cadence, or turn it off, just ask Claude (e.g. *"move my
market report to 6pm ET"* or *"pause the market agent"*).
