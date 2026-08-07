# Edgar's Stock Watchlist & Portfolio

> This file is the memory of the daily stock-market agent. Edit it whenever your
> holdings or the tickers you're tracking change. You can edit it directly on
> GitHub, or just ask Claude in a session ("add TSLA to my watchlist", "I bought
> 100 NVDA at $120", "close my AAPL position") and it will update and push it here.
>
> **Market covered:** U.S. equities (NYSE / NASDAQ). Crypto is out of scope.
> Keep tickers in their U.S. exchange symbol (e.g. `AAPL`, `NVDA`, `MSFT`).
> Leave `Avg Cost` as `-` if you don't want to track cost basis for a name.

---

## 1. Positions (stocks I own)

Source: Robinhood screenshots (Aug 2026). Avg cost was only visible for SPCX.
For NVDA / TSLA / MSFT the screenshots showed shares but not cost basis, so
`Avg Cost` is left as `-` — tell Claude your entry prices and it'll fill them in
so the agent can report unrealized P/L.

| Ticker | Company | Shares | Avg Cost (USD) | Notes / thesis |
|--------|---------|--------|----------------|----------------|
| NVDA | NVIDIA | 1.43 | - | AI compute core holding |
| TSLA | Tesla | 1.22 | - | EV / robotaxi / autonomy |
| MSFT | Microsoft | 0.488080 | - | AI + cloud (Azure / OpenAI) |
| SPCX | SpaceX (via Robinhood) | 5.95641 | 116.35 | ⚠️ See note below — private-company exposure, not a normal liquid ticker |

> **⚠️ SPCX needs confirmation.** In Robinhood this is labeled **"SpaceX"**
> (private-company / pre-IPO exposure), *not* the "SPAC & New Issue ETF" that
> normally trades under ticker SPCX. It showed up with **two different share
> counts**: 2.25 shares (with −$71.29) in the "Investing" view and **5.95641
> shares @ $116.35 avg cost** (≈99.98% of the $682 brokerage) in the "Brokerage"
> view — likely two separate accounts. Please confirm the total you want tracked.
> Because it's a private-company product, live daily quotes may be limited; the
> agent will report what it can and flag when a price isn't available.

> **Crypto (out of scope):** You also hold **BTC** (~0.00917131). This agent
> covers U.S. equities only, so BTC won't appear in the daily report. Say the
> word if you want a crypto line added.

## 2. Watchlist (stocks I'm following, not owned yet)

Tickers you want a daily read on — moves, news, and whether the thesis changed.
(Empty for now — add names here, or tell Claude "add AMD to my watchlist".)

| Ticker | Company | Why I'm watching / what I'm waiting for |
|--------|---------|------------------------------------------|
|  |  |  |

## 3. Themes / sectors I care about (optional)

The agent biases its "interesting movers" scan toward these:

- AI & semiconductors
- Quantum computing
- Space & defense
- EV & autonomy

---

_Not investment advice. This file and the reports it drives are informational._
