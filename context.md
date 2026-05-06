# TikTok Analytics Tool — Project Context

## Problem Statement

I'm building **CreatorPulse**, a TikTok analytics tool for food content creators that provides AI-powered growth insights. The tool pulls real TikTok data via the ScrapeCreators API and analyzes it using Claude AI to surface actionable recommendations.

## Project Goals

Create a working analytics dashboard that:
1. Fetches profile and video data from TikTok via ScrapeCreators API
2. Calculates PM-relevant growth metrics
3. Provides AI-powered analysis using Claude API
4. Demonstrates product thinking and technical execution for Shopify APM application

## Technical Stack

### Frontend
- **File:** `tiktok_analytics.html`
- **Tech:** Vanilla HTML/CSS/JavaScript (no framework needed for MVP)
- **APIs:** ScrapeCreators (TikTok data) + Anthropic Claude (AI analysis)
- **Runs locally via:** VS Code Live Server

### API Integrations

**ScrapeCreators API:**
- Profile endpoint: `https://api.scrapecreators.com/v1/tiktok/profile?handle={handle}`
- Videos endpoint: `https://api.scrapecreators.com/v1/tiktok/user/posts?handle={handle}`
- Auth: `x-api-key` header with ScrapeCreators API key

**Anthropic Claude API:**
- Endpoint: `https://api.anthropic.com/v1/messages`
- Model: `claude-sonnet-4-20250514`
- Used for analyzing video performance data and generating growth recommendations

## Product Metrics Being Tracked

The tool surfaces PM-relevant metrics that align with content growth strategy:

**Account-Level Benchmarks:**
- Average Engagement Rate — baseline for content performance
- Average Views per Video — typical reach indicator
- Share Rate (shares/views) — virality signal, indicates algorithm favor
- Comment Rate (comments/views) — community strength indicator

**Per-Video Analysis:**
- Views, Likes, Comments, Shares (raw metrics)
- Engagement Rate: `(likes + comments + shares) / views * 100`
- Share-to-View Ratio — virality indicator
- Comment-to-Like Ratio — community depth indicator

**Segmented Views:**
1. **Top Performers** (top 5 by engagement rate) — content to replicate
2. **Underperformers** (high views, low engagement) — algorithm pushed but didn't resonate
3. **All Videos** — complete performance view

**Why these metrics matter:**
- **Input metrics** (what creator controls): content type, posting cadence
- **Output metrics** (what we measure): views, engagement
- **Leading indicators** (what predicts growth): shares predict algorithm push, comments predict retention
- **Actionable insights**: which formats work, what content gaps exist

## AI Analysis Strategy

Claude AI analyzes the metrics to provide:
1. Pattern recognition across top videos
2. Engagement quality analysis (not just raw views)
3. Algorithm signals based on share/comment behavior
4. Content gaps and opportunities
5. 3 specific video ideas for the coming week

The prompt is structured to frame everything through a **product management lens**: metrics → hypothesis → actionable experiments.

## Design Decisions

### Why ScrapeCreators over official TikTok API?
- **Timeline constraint** — Official TikTok API requires 5-10 day approval process
- **Scope appropriate** — ScrapeCreators provides sufficient data for MVP demo
- **Pragmatic tradeoff** — Shows ability to make build vs. wait decisions
- **Future upgrade path** — Could swap to official API when approved

### Why client-side API calls?
- **Simplicity** — Single HTML file, no backend required initially
- **Demo-friendly** — Users can bring their own API keys to test
- **Appropriate for portfolio** — Shows working prototype quickly

### API Key Security Note
For this portfolio project, API keys are entered by the user in the frontend. In a production app, I would:
1. Store API keys server-side as environment variables
2. Implement user authentication (e.g., OAuth)
3. Rate-limit requests per user
4. Never expose keys in client-side code

This approach is acceptable for a demo because:
- Recruiters can test with their own keys
- Shows I understand the security limitation
- Demonstrates pragmatic tradeoffs for MVP scope

### Why these specific metrics?
Chosen to demonstrate PM thinking:
- **North star metric:** Engagement rate (not just views — quality over quantity)
- **Leading indicators:** Share rate and comment rate predict future growth
- **Actionable segmentation:** Top performers vs. underperformers guides content strategy
- **Benchmark context:** Account averages help evaluate individual video performance

## Current Implementation

**Frontend (tiktok_analytics.html):**
- Profile card with follower stats, total likes, video count
- Metrics dashboard showing account-level benchmarks
- Three segmented video views (Top Performers, Underperformers, All Videos)
- Per-video cards with engagement metrics and quality indicators
- AI analysis section with Claude-generated growth recommendations

**User Flow:**
1. Enter TikTok handle + ScrapeCreators API key
2. Click "Fetch My Analytics" → loads profile + videos
3. Dashboard populates with calculated metrics
4. Click "Get AI Growth Strategy" → Claude analyzes data
5. Receive actionable recommendations

## Use Case

This tool is being built as part of an application to Shopify's APM program (deadline: May 11, 2026). The application specifically asks for "hands-on experience making things with AI" and evidence of building products. This project demonstrates:
- Product thinking (metric selection, user needs)
- Technical execution (API integration, UI development)
- AI integration (Claude API for analysis)
- Pragmatic decision-making (MVP scope, timeline management)

## Planned Deliverables

1. **Working tool** — Functional analytics dashboard
2. **Loom demo** — 2-3 minute video showing tool in action with real data
3. **GitHub repo** — Public code with clean README
4. **Resume bullet** — Links to GitHub + Loom for recruiters to review

## Timeline

**Target:** Complete by end of day (May 7, 2026) to allow time for:
- Shopify store setup (coming soon page)
- Application question drafting
- Resume updates
- Submission by May 11 deadline

---

## Files in Project

- `tiktok_analytics.html` — Frontend (already built, in workspace)
- `context.md` — This file (project documentation)