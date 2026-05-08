# flight-claim-mcp

Free, open-source MCP server that helps you claim flight compensation. Tell Claude what happened — it figures out what you're owed, under which regulation, and drafts the letter.

Covers **EU261**, **UK261**, **Canadian APPR**, and **US DOT** rules.

## What it does

- Calculates exact compensation (EU261 up to €600/person, UK261 up to £520, APPR up to CAD $1,000, US DOT up to $1,550 for denied boarding)
- Handles delays, cancellations, denied boarding, and missed connections
- Knows which regulation applies based on your route and airline
- Determines whether "extraordinary circumstances" holds up
- Covers duty of care: meals, hotels, transport — even when cash compensation doesn't apply
- Links directly to the airline's claim portal and the relevant enforcement body
- Drafts formal claim letters citing the correct regulation and case law
- Generates a letter before action for small claims court if the airline rejects

## Setup

### 1. Install

```bash
npm install -g flight-claim-mcp
```

Or run without installing:

```bash
npx flight-claim-mcp
```

### 2. Add to Claude

**Claude Desktop** — edit `~/Library/Application Support/Claude/claude_desktop_config.json` (Mac) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "flight-claim": {
      "command": "npx",
      "args": ["flight-claim-mcp"],
      "env": {
        "AVIATIONSTACK_API_KEY": "your_key_here"
      }
    }
  }
}
```

**Claude Code** — edit `.claude/settings.json` in your project or `~/.claude/settings.json` globally:

```json
{
  "mcpServers": {
    "flight-claim": {
      "command": "npx",
      "args": ["flight-claim-mcp"],
      "env": {
        "AVIATIONSTACK_API_KEY": "your_key_here"
      }
    }
  }
}
```

The `AVIATIONSTACK_API_KEY` is optional — the tool works without it, you'll just need to verify flight delays manually (Flightradar24 screenshots work fine as evidence).

### 3. Get a free AviationStack key (optional)

Sign up at [aviationstack.com/signup/free](https://aviationstack.com/signup/free) — free tier gives 500 API calls/month, which is plenty for personal use.

## Usage

Just describe your situation to Claude in plain English:

> "My Ryanair flight FR1234 from Rome to London on March 15th was delayed 4 hours. There were 3 of us. The airline said it was a technical fault."

> "We missed our connection in Frankfurt because our first flight was late. Can we claim?"

> "The airline cancelled our flight the night before. What are we owed?"

> "They bumped me off a United flight at JFK. What's the compensation?"

> "Draft me a claim letter for my easyJet delay."

> "They rejected our claim — generate a letter before action for small claims."

## Tools

| Tool | What it does |
|---|---|
| `assess_claim` | Calculates compensation, identifies the regulation, links to the claim portal and enforcement body |
| `get_flight_status` | Looks up actual departure/arrival times to verify the delay (requires API key) |
| `draft_claim_letter` | Generates a ready-to-send formal letter citing the correct regulation and case law |

## Supported regulations

| Regulation | Coverage | Max compensation |
|---|---|---|
| EU261/2004 | Flights from EU/EEA airports, or EU/EEA carriers from anywhere | €600/person |
| UK261 | Flights from UK airports, or UK carriers from anywhere | £520/person |
| Canadian APPR | Flights departing Canadian airports | CAD $1,000/person |
| US DOT | Involuntary bumping + 2024 cancellation refund rules | $1,550/person (bumping) |

## Contributing

PRs welcome — especially for:
- Additional airline portal URLs
- More enforcement body details
- Additional country regulations (Brazil ANAC, Australia ACCC, etc.)

## License

MIT
