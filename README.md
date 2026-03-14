# BeyondRachit Portfolio

A clean portfolio site for a YouTube thumbnail designer, built with React, TypeScript, Vite, and Tailwind CSS.

## Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- GSAP
- Lenis
- Netlify Functions / Vercel API route for contact form delivery

## Features

- Responsive layout for phone, tablet, and desktop
- Smooth scrolling and lightweight motion effects
- Filterable thumbnail gallery
- Telegram-powered contact form backend
- Production build optimized with manual chunks and terser

## Local setup

Requirements:

- Node.js 18.18+ 
- npm

Install and run:

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Environment variables

The contact form serverless function expects these variables:

```env
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id
```

Telegram setup:

1. Create a bot with @BotFather.
2. Get your bot token.
3. Get your chat ID from @userinfobot or a similar Telegram ID bot.

## Deployment

### Netlify

This repo is already configured for Netlify in `netlify.toml`.

Use these settings:

- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- Node version: `20`

Add these environment variables in the Netlify dashboard:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

### Vercel

The repo also includes `api/telegram.js` for Vercel-style serverless deployment.

Add the same environment variables in the Vercel dashboard:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

## Project content

Most editable content lives in `src/data/content.ts`.

Use that file to update:

- profile text
- social links
- project thumbnails
- stats and skills

## Notes

- Images are served from `public/images`
- Resume file is served from `public/resume.pdf`
- The site uses hash links, so no SPA rewrite rule is required for section navigation

## Scripts

- `npm run dev` starts the local dev server
- `npm run build` creates the production build
- `npm run preview` previews the production build locally
