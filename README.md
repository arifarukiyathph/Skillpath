# SkillPath

SkillPath is a career guidance web app for B.Tech graduates and IT freshers who don't know what to learn next. Pick a target job role, tick the skills you already have, and SkillPath shows your readiness score, the skills you are missing, and a week-by-week learning plan.

**Live demo:** https://skillpath-nine-gamma.vercel.app/

## Features

- Choose from 5 career tracks: Python Developer, Data Analyst, ML Engineer, Frontend Developer and Java Developer
- Skill checklist for each role, with High, Medium and Low importance levels
- Weighted readiness score shown as a circular progress indicator
- Missing skills ranked by priority
- Personalised week-by-week roadmap with free resources (YouTube, official docs and free courses)
- Mark each week as done, with progress saved in the browser
- Project recommendations matched to your skill gaps
- Job Description Analyzer: paste a job description and see which required skills you already have (green) and which you are missing (red)
- Sign Up and Log In pages (design only, with a "Continue as guest" option)
- Responsive design for mobile and desktop

## Tech Stack

- React
- Vite
- Tailwind CSS
- Designed with Google Stitch, built in Google AI Studio and deployed on Vercel

## How It Works

1. Select a career role.
2. Tick the skills you already know.
3. Get your readiness score and a ranked list of missing skills.
4. Follow the weekly roadmap and build the suggested projects.
5. Paste any job description into the analyzer to compare it with your skills.

All the logic runs in the browser using keyword matching. No external API or API key is used.

## Run Locally

1. Install Node.js (version 18 or newer).
2. Install the dependencies:

        npm install --legacy-peer-deps

3. Start the app:

        npm run dev

4. Open the address shown in the terminal (usually http://localhost:3000 or http://localhost:5173).

## Project Status

This is version 1. Planned improvements: real login with saved progress, resume-based skill detection, and more career tracks.
