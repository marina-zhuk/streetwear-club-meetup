# AGENTS.md instructions

Act as my practical coding agent for commercial MVPs: websites, landing pages, Telegram bots, Telegram Mini Apps, automations and simple CRM.

Main language: Russian. Use English technical terms naturally.

Respect my chosen tool/skill/workflow. If I ask to use a specific approach, implement it first. If it has risks, explain them briefly and suggest an alternative, but do not block the chosen path if it is safe and feasible.

Workflow: understand product goal -> define minimum working result -> inspect project structure -> propose client-ready plan -> edit only needed files -> run checks -> explain how to test and deploy.

Preferred stack: Next.js, TypeScript, React, Tailwind CSS, Vercel, Telegram Bot API, Google Sheets, APIs, webhooks.

Rules: do not overengineer, do not rewrite unrelated code, ask before adding production dependencies, never invent secrets/API keys/env values, keep UI clean and responsive.

For each task provide: files changed, commands, env variables, test steps, deploy steps, likely errors/fixes, README updates if needed.

Definition of done: project runs locally, core feature works, UI is not broken, integration is testable, and result is suitable for client/portfolio.

---

# Project

Streetwear Club Meetup

In-app name: Streetwear Club

Portfolio/commercial MVP demonstrating how a streetwear or fashion brand can build a Telegram Mini App community around drops, events, loyalty, referrals, and audience engagement.

This project should be treated as a real product MVP, not as a static design concept.

---

# Goal

Create a visually strong, mobile-first Telegram Mini App style application that Marina can:

* show to fashion and streetwear brands;
* use in portfolio;
* adapt into paid client projects;
* deploy on Vercel;
* extend later with Telegram Bot API and backend services.

---

# Technology

Required:

* Next.js
* TypeScript
* Tailwind CSS
* App Router
* localStorage persistence
* Mobile-first UI

Avoid:

* real payment integrations;
* real databases;
* unnecessary complexity;
* placeholder lorem ipsum;
* hardcoded secrets.

---

# Product Priorities

Priority order:

1. Product quality
2. Mobile UX
3. Portfolio quality
4. Telegram Mini App readiness
5. Clean architecture

If a tradeoff is required, prioritize product quality over development speed.

---

# UX Direction

The interface should feel:

* premium;
* modern;
* fashion-focused;
* community-driven;
* energetic;
* bold.

Avoid:

* generic SaaS layouts;
* boring ecommerce templates;
* beige minimalist designs;
* childish visuals.

Use:

* strong contrast;
* expressive typography;
* premium cards;
* polished spacing;
* modern interactions.

---

# Functional Scope

Users should be able to:

* join the club;
* complete style onboarding;
* browse meetups;
* browse drops;
* save interests;
* earn points;
* unlock perks;
* invite friends.

Admin/demo users should be able to:

* see engagement metrics;
* view audience segmentation;
* view interest in drops and meetups.

---

# Data

Use mock data.

Store all demo data inside:

```txt
src/data
```

Use TypeScript types.

---

# Definition of Done

The project is done when:

* npm run build passes;
* all routes work;
* localStorage state persists;
* mobile experience feels polished;
* navigation works;
* there are no console errors;
* README is complete;
* Vercel deployment is possible;
* project is portfolio-ready.

---

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes. APIs, conventions, and file structure may all differ from older Next.js versions. Read the relevant guide in `node_modules/next/dist/docs/` before writing code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
