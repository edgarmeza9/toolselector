# Daily U.S. Market After-Close Report — Specification

This is the "brain" of the after-close stock agent. It defines exactly what the
report must contain, how to research it, and how to deliver it. It is used in two
ways:

1. **Automatically** by the scheduled Routine every weekday after the U.S. close.
2. **Manually** via the `/stock-market-summary` skill inside any session.

**Market:** U.S. equities (NYSE / NASDAQ). **Report language:** English.
**Recipient:** edgar@institutotrivium.org (delivered by Gmail).

---

## Step 0 — Only run on a real trading day

Before doing anything else, determine whether **today** was a U.S. equities
trading day (regular session).

- Skip weekends (Sat/Sun).
- Skip NYSE/NASDAQ holidays (New Year's Day, MLK Day, Presidents' Day, Good
  Friday, Memorial Day, Juneteenth, Independence Day, Labor Day, Thanksgiving,
  Christmas — plus any special closures).
- Use a quick web search to confirm the market was open today and, ideally, how
  the major indices closed. If the market was **closed**, do **not** send an
  email and do **not** produce a report — exit silently. (On an early-close/
  half-day, still produce the report.)

If today was a trading day, continue.

---

## Step 1 — Load Edgar's watchlist

Read `watchlist.md` from the `edgarmeza9/toolselector` repository, branch
`claude/stock-market-summary-agent-jdtl65`.

- In an automated Routine run (fresh session), read it via the GitHub tool
  `get_file_contents` (owner `edgarmeza9`, repo `toolselector`, path
  `watchlist.md`, ref `claude/stock-market-summary-agent-jdtl65`).
- In a manual session where the repo is checked out, just read the local file.

Parse three things: **Positions** (with shares + optional avg cost), the
**Watchlist** (followed tickers), and the **Themes/sectors** Edgar cares about.
Ignore any rows still marked `(example — replace me)`.

---

## Step 2 — Research (use live web search)

All numbers must come from **today's** session. Use web search against reliable
finance sources (e.g. major finance news, exchange data, reputable aggregators).
Gather:

1. **Index close:** S&P 500, Nasdaq Composite, Dow — level and % change, plus
   the single biggest macro driver of the day (Fed, CPI/jobs, oil, rates, a
   mega-cap earnings print, etc.).
2. **Biggest movers:** the day's largest % gainers and losers among liquid
   large/mid-caps (roughly > $2B market cap; avoid illiquid micro-caps and
   low-price pump names unless genuinely newsworthy). For each, the reason it
   moved (earnings, guidance, upgrade/downgrade, M&A, FDA, macro, etc.).
3. **Interesting movers with a catalyst:** stocks that moved a lot **and** have a
   real, explainable catalyst — biased toward Edgar's themes/sectors when
   possible. This feeds Section 2.
4. **Edgar's names:** today's move and any market-moving news for every ticker in
   his Positions and Watchlist.

If a specific data point can't be confirmed, say so rather than inventing it.
Never fabricate prices, percentages, or headlines.

---

## Step 3 — Produce the report (3 sections)

### Section 1 — Market Recap: today's biggest movers
- One short paragraph: how the major indices closed and the day's main driver.
- **Top gainers** (5–8): ticker, company, % move, and a one-line "why".
- **Top losers** (5–8): ticker, company, % move, and a one-line "why".
- Keep each explanation to 1–2 sentences, plain and concrete.

### Section 2 — 10 to 20 interesting stocks to consider
A curated list of **10–20** stocks that (a) moved meaningfully today and (b) are
genuinely interesting to consider — not just random movers. For each:

- **Ticker — Company** | today's % move | volume note (e.g. "3x avg volume").
- **Catalyst / context:** what happened and why it matters (2–3 sentences).
- **Why it's interesting:** the angle — momentum breakout, oversold reversal,
  earnings beat with raised guidance, sector rotation, etc.
- **Watch / risk:** the key level, upcoming event, or main risk.

Aim for a mix: some momentum/breakout names, some pullback/reversal candidates,
and lean toward Edgar's themes (AI, semis, quantum, etc.) when the day offers
them. This section is ideas to research, **not** buy recommendations.

### Section 3 — Your portfolio & watchlist update
Using `watchlist.md`:

- **Positions:** for each holding — today's % move and $ move; if `Avg Cost` and
  `Shares` are given, estimated position value and unrealized P/L (% and $); any
  news that moved it today; a one-line status ("quiet", "earnings in 3 days",
  "broke below 50-day", etc.).
- **Watchlist:** for each followed ticker — today's move, any relevant news, and
  whether anything changed the thesis or hit the level Edgar said he's waiting
  for. Explicitly flag if a "waiting for a pullback"-type condition triggered.
- **Flags:** a short bullet list of anything that needs attention across all his
  names — big moves (>5%), earnings in the next ~5 trading days, analyst actions,
  or notable news.

---

## Step 4 — Format & deliver by email

Send an email via Gmail to **edgar@institutotrivium.org**.

- **Subject:** `📈 Market Close — {Weekday}, {Month D, YYYY}` (e.g.
  `📈 Market Close — Thursday, Aug 7, 2026`).
- **Body:** clean, scannable **HTML**. Use headings for the 3 sections, and
  simple HTML tables for movers and portfolio. Bold the tickers. Keep it
  skimmable on a phone. Put index levels and Edgar's portfolio flags near the top
  as a quick "TL;DR".
- End with a one-line footer: `Not investment advice — informational only.` and
  the report timestamp (U.S. Eastern).

If run manually via the skill, also print the report in the chat (in addition to,
or instead of, email if the user asks).

---

## Guardrails
- This is **informational, not financial advice** — say so in every report.
- Use only real, today-sourced data. If something can't be verified, flag it.
- Prefer liquid names; call out when a mover is thin/illiquid/speculative.
- Keep the tone concise and executive — Edgar reads many briefings.
