# PrepMaster — Exam Preparation Platform

A complete, realistic exam-preparation platform for Bangladeshi aspirants,
built as a static HTML/CSS/JS project (GitHub Pages compatible).

## Pages
- `index.html` — landing page with hero, live-feel score card, stats, featured tracks, how-it-works, analytics preview, testimonials and CTA
- `exams.html` — 12 exam tracks (BCS, Bank Job, SSC, HSC, University Admission, IELTS, GRE, GMAT, NTRCA, Primary Teacher, Medical, Engineering) with search, category/level filters, sorting, favourites and a syllabus modal per track
- `mock.html` — playable timed MCQ mock test: 24-question bank across Bangla, English, Math, GK, Science and ICT, countdown timer, question palette, mark-for-review, optional −0.25 negative marking, score + percentile result, subject breakdown and per-question explanations
- `planner.html` — study planner & analytics: daily target, task list by subject, subject-wise progress, weak-topic recommendations from mock results, score trend and streak
- `mentors.html` — 8 mentors with day/time-slot counselling booking
- `pricing.html` — monthly/yearly plans, promo codes (MERIT20, STUDENT10), bKash/Nagad/card checkout flow
- `login.html`, `signup.html`, `forgot.html` — local accounts; passwords stored only as salted SHA-256 hashes (WebCrypto) in the browser, never in plaintext and never sent anywhere
- `dashboard.html` — enrolled tracks with progress, mock history + trend, streak, achievements, mentor bookings and payments
- `about.html`, `contact.html`, `faq.html` — company, working contact form and FAQ accordion

## Features
- Dark/light theme toggle (persisted), fully phone-responsive
- All state (accounts, enrolments, favourites, mocks, tasks, bookings, orders, messages) persists in `localStorage`
- Real free-license photography stored locally in `images/` (see `images/SOURCES.md`)
- Original fictional brand; no real-service login replicas, no credential collection

## Run locally
Open `index.html` in a browser, or serve the folder:
`python3 -m http.server 8000`
