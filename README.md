# OPD Claim Adjudication Tool

**Plum Health Insurance — AI Automation Engineer Intern Assignment**  
Pardhu Bathula · B.Tech AI & DS · IIIT Sri City · 2024

---

## Overview

A React web application that automates the adjudication of Outpatient Department (OPD) insurance claims. The tool accepts structured claim inputs, applies Plum's OPD Advantage policy rules via an LLM reasoning engine, and returns a decision (Approved / Rejected / Partial / Manual Review) with a confidence score and step-by-step reasoning trace.

---

## Problem Statement

Claims teams at Plum manually review each OPD submission against policy terms — checking waiting periods, sub-limits, exclusions, pre-authorisation requirements, and fraud patterns. This is repetitive and time-consuming. This tool automates routine claims so only edge cases need human attention.

---

## How It Works

1. User fills a structured claim form (member info, bill breakdown, doctor details, diagnosis).
2. Form data is assembled into a natural-language prompt.
3. The prompt is sent to the Claude Sonnet API with a policy-encoded system prompt.
4. The LLM returns a structured JSON decision.
5. The UI renders the decision with a deduction table, confidence bar, reasoning steps, and a bill breakdown chart.

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18, Vite                      |
| Charts      | Recharts                            |
| AI / LLM    | Anthropic Claude Sonnet API         |
| Deployment  | Vercel                              |
| Styling     | CSS-in-JS (no external CSS library) |

---

## Project Structure

```
plum-opd-adjudication/
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── src/
    ├── main.jsx
    ├── App.jsx                      # Main app, step routing
    ├── constants/
    │   ├── policy.js                # Policy config, test cases, static data
    │   └── theme.js                 # Colour tokens and shared styles
    ├── utils/
    │   ├── adjudicate.js            # Claude API call logic
    │   └── format.js                # INR formatter, helpers
    └── components/
        ├── ui.jsx                   # Reusable UI primitives
        ├── Stepper.jsx              # Step progress indicator
        ├── BillChart.jsx            # Recharts bar chart
        └── DecisionResult.jsx       # Full result view
```

---

## Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/pardhu0201/plum-opd-adjudication.git
cd plum-opd-adjudication

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

> **Note:** The app calls the Anthropic API through a proxy when running on claude.ai.  
> For local development, you will need an `ANTHROPIC_API_KEY` and a small proxy or backend route.

---

## Test Cases

Six preset test cases from the assignment are available as quick-load buttons:

| Case                   | Expected Decision |
|------------------------|-------------------|
| Simple consultation    | APPROVED          |
| Dental + cosmetic      | PARTIAL           |
| Diabetes waiting period| REJECTED          |
| MRI without pre-auth   | REJECTED          |
| Apollo cashless        | APPROVED          |
| Fraud flag             | MANUAL_REVIEW     |

---

## Known Limitations

- Accepts structured form input only — does not process actual document images (no OCR).
- No persistent storage; each session is stateless.
- Annual limit tracking requires a database of prior claims (not implemented in this prototype).

---

## Future Improvements

- Document upload with OCR (Tesseract / Google Vision) to extract fields from prescription images.
- PostgreSQL backend to track annual claim usage per member.
- Admin panel for policy configuration.
- Manual review queue for flagged claims.

---

## Author

**Pardhu Bathula**  
B.Tech Artificial Intelligence & Data Science  
IIIT Sri City, Chittoor, Andhra Pradesh  
pardhu.b23@iiits.in · [github.com/pardhu0201](https://github.com/pardhu0201)
