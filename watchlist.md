# Edgar's Stock Watchlist & Portfolio

> This file is the memory of the daily stock-market agent. Edit it whenever your
> holdings or the tickers you're tracking change. You can edit it directly on
> GitHub, or just ask Claude in a session ("add TSLA to my watchlist", "I bought
> 100 NVDA at $120", "close my AAPL position") and it will update and push it here.
>
> **Market covered:** U.S. (NYSE / NASDAQ).
> Keep tickers in their U.S. exchange symbol (e.g. `AAPL`, `NVDA`, `MSFT`).
> Leave a cell as `-` if you don't want to track it.

---

## 1. Positions (stocks I own)

The agent uses `Shares` and `Avg Cost` (optional) to estimate your unrealized
P/L. If you don't want to share cost basis, leave `Avg Cost` as `-` and it will
just report the daily move and news.

| Ticker | Company | Shares | Avg Cost (USD) | Notes / thesis |
|--------|---------|--------|----------------|----------------|
| _(example — replace me)_ NVDA | NVIDIA | 50 | 120.00 | AI compute core holding |
| _(example — replace me)_ AAPL | Apple | 30 | 190.00 | Long-term anchor |

## 2. Watchlist (stocks I'm following, not owned yet)

Tickers you want a daily read on — moves, news, and whether the thesis changed.

| Ticker | Company | Why I'm watching / what I'm waiting for |
|--------|---------|------------------------------------------|
| _(example — replace me)_ TSLA | Tesla | Waiting for a pullback / robotaxi news |
| _(example — replace me)_ AMD  | AMD | AI GPU share-gain story vs. NVDA |

## 3. Themes / sectors I care about (optional)

Free text — the agent will bias its "interesting movers" scan toward these.
Examples: AI & semiconductors, quantum computing, cybersecurity, LATAM ADRs,
energy transition, data centers.

- AI & semiconductors
- Quantum computing
- (add your own)

---

_Not investment advice. This file and the reports it drives are informational._
