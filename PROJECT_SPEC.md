# PROJECT_SPEC.md

## Product

Streetwear Club Meetup

In-app title:

Streetwear Club

---

## Product Type

Telegram Mini App style community platform for streetwear and fashion brands.

---

## Main Idea

Users join a private streetwear community.

Inside the app they can:

* discover upcoming meetups;
* follow clothing drops;
* complete style onboarding;
* collect loyalty points;
* unlock perks;
* invite friends.

Brands receive:

* lead collection;
* community growth;
* demand testing;
* audience segmentation;
* referral growth;
* engagement analytics.

---

## Required Routes

### /

Main landing screen.

Contains:

* hero section;
* value proposition;
* join CTA;
* featured meetup;
* featured drop;
* perks preview.

---

### /onboarding

Collect:

* nickname;
* city;
* style interests.

Save to localStorage.

---

### /meetups

Show upcoming community events.

Allow users to:

* mark interest;
* save events.

Persist state.

---

### /drops

Show mock product drops.

Allow users to:

* follow drops;
* mark interest;
* unlock early access.

Persist state.

---

### /club

Member profile page.

Show:

* profile;
* points;
* style profile;
* unlocked perks;
* saved interests.

---

### /invite

Referral page.

Show:

* invite text;
* copy button;
* invite counter;
* rewards explanation.

---

### /admin

Mock business dashboard.

Metrics:

* members;
* onboarding completion;
* meetup interest;
* drop interest;
* referrals;
* top city;
* top style;
* most wanted drop.

---

### /proposal

Explain business value.

Topics:

* lead generation;
* loyalty;
* audience insights;
* drop testing;
* community growth;
* Telegram ecosystem.

---

## Core Features

### Membership

Users join the club.

### Style Quiz

4-6 questions.

Returns:

* style profile;
* points reward.

### Loyalty

Points system.

### Referral

Friend invitation mechanics.

### Meetups

Community engagement.

### Drops

Fashion launch engagement.

---

## Visual Direction

Premium streetwear.

Dark base.

Strong contrast.

Bold typography.

Editorial fashion influence.

Mobile-first.

Telegram Mini App feel.

Avoid generic SaaS visuals.

---

## Technical Requirements

* clean Next.js App Router project structure;
* reusable UI components;
* typed mock data;
* no lorem ipsum;
* no real copyrighted brand assets;
* no real payments;
* no real database;
* no hardcoded secrets in source files;
* Telegram bot token must not be used in frontend;
* if Telegram integration is added, token must be server-side only.

---

## Required Root Files

* README.md
* AGENTS.md
* PROJECT_SPEC.md
* .env.example

---

## Required Components

* AppShell
* BottomNav
* HeroSection
* JoinClubForm
* StyleQuiz
* MeetupCard
* DropCard
* MemberCard
* PointsCard
* PerkCard
* ReferralBox
* AdminMetricCard
* ProposalSection

---

## Data Files

Store mock data in `/src/data`:

* meetups.ts
* drops.ts
* perks.ts
* quiz.ts
* adminMetrics.ts

---

## LocalStorage State

Persist MVP state for:

* member profile;
* quiz result;
* points;
* interested meetups;
* saved meetups;
* interested drops;
* early access drops;
* referral count.
