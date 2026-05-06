# CreatorPulse — AI-Powered TikTok Analytics

A growth analytics dashboard for TikTok creators. Enter any TikTok handle to view engagement metrics, top-performing content, and receive AI-generated growth recommendations powered by Claude.

🎥 [Watch Demo](https://www.loom.com/share/41e721b9f045435abefa9b512a76965a)

---

## Features

- **Real-time TikTok data** — Profile stats and last 20 videos via ScrapeCreators API
- **PM-relevant metrics** — Engagement rate, share rate, comment rate, and performance benchmarks
- **Intelligent segmentation** — Identifies top performers and underperformers automatically
- **AI growth strategy** — Claude analyzes your content and provides actionable recommendations

---

## Tech Stack

**Frontend:** Vanilla HTML/CSS/JavaScript  
**Backend:** Node.js + Express  
**APIs:** ScrapeCreators (TikTok data), Anthropic Claude (AI analysis)  

---

## Setup

1. Clone the repo:
```bash
   git clone https://github.com/priscillatenk/creatorpulse.git
   cd creatorpulse
```

2. Install dependencies:
```bash
   npm install
```

3. Create a `.env` file with your API keys:
SCRAPECREATORS_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here

4. Run the server:
```bash
   npm start
```

5. Open http://localhost:3000

---

## Project Context

Built as part of my application to Shopify's APM program. This project demonstrates:
- Product thinking (metric selection, user segmentation)
- Technical execution (API integration, backend development)
- AI integration (Claude-powered analysis)
- Pragmatic problem-solving (API endpoint changes, CORS handling)

---

## Architecture Notes

**Why Express backend?**  
The ScrapeCreators API blocks browser requests due to CORS policy. The Express server proxies requests and keeps API keys secure server-side.

**Metrics tracked:**
- Engagement Rate = (likes + comments + shares) / views
- Share Rate = virality indicator
- Comment Rate = community strength
- Top Performers = highest engagement (study these)
- Underperformers = high views but low engagement (algorithm pushed, audience didn't connect)

---

## Screenshots

AIGrowthStragedy.png 
TopPerformers.png 
PerformanceOverview.png 

---

## Future Improvements

- OAuth authentication for secure multi-user access
- Historical tracking to measure growth over time
- Content calendar integration
- Export reports as PDF