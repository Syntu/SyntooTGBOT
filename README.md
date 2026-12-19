# Syntoo's NEPSE Bot

Telegram bot built with Cloudflare Workers. Initial MVP commands: `/start`, `/help`, `/stock SYMBOL`, and `/market`.

## Data source

Uses the public, unofficial [Nepse-All-Scraper API](https://samirwagle.github.io/Nepse-All-Scraper/). Availability and freshness depend on that external project. It is not an official NEPSE API. Fields not present in the source are reported as unavailable.

## Cloudflare setup

1. Create a Cloudflare Worker and connect this GitHub repository (or deploy with Wrangler).
2. Add Worker secrets:
   - `TELEGRAM_BOT_TOKEN`: token from BotFather.
   - `WEBHOOK_SECRET`: a random secret string (1–256 chars, letters/numbers/underscore/hyphen recommended).
3. Deploy the Worker.
4. Set Telegram webhook to `https://YOUR-WORKER.workers.dev/telegram` and use the same webhook secret in Telegram's `secret_token` field.
5. Open `https://YOUR-WORKER.workers.dev/health` to test the Worker.

Never put Telegram tokens or secrets in GitHub files.

## Current limitations

- Public source is unofficial and may change or become unavailable.
- Live tick-by-tick prices are not guaranteed.
- Technical indicators are calculated only when sufficient OHLC history is available.
- ADX, SuperTrend, ATR, fundamentals, sector-wide scans, portfolio, watchlists, alerts and scheduled reports are planned for later phases.
