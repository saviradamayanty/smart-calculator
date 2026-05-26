# Smart Calculator Pro™

A parody calculator web app that gatekeeps every result behind a "watch an ad" or "pay Rp 40.000" choice — a satirical take on dark patterns in modern apps.

## Features

- Standard calculator UI (digits, operators, decimal, clear, equals)
- Choice modal after each `=`: watch a fake video ad or pay
- Fake "skip in 5" video ad and fake payment checkout
- Pop-up banner ads

## Tech Stack

- Vanilla HTML / CSS / JavaScript (ES modules)
- [Vite](https://vitejs.dev/) as the dev server / bundler

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |

## Project Structure

```
.
├── index.html
├── styles.css
├── js/
│   ├── main.js         # Entry point — wires modules together
│   ├── calculator.js   # Calculator state & operations
│   ├── choice.js       # Ad-or-pay choice modal
│   ├── ads.js          # Video and banner ad logic
│   └── payment.js      # Fake payment checkout
└── assets/
```

## Disclaimer

This project is a parody. No real ads are shown, no real payments are processed, and no data is collected.
