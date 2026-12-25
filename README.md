<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1R33Gs5w1H_-yf9Hf1sP7OuDdjiLODrVI

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Before you publish

The Gemini API key is built into the browser code (see `define` in `vite.config.ts`), so anyone who opens a published build can read it. Run it locally or in AI Studio, or put the Gemini call behind a small server first.

Design rules are in [DESIGN.md](DESIGN.md).
