🍱 TiffinAI — Personalized Tiffin Discovery Platform
📌 Overview

TiffinAI is a full-stack web platform designed to help students, hostel residents, and working professionals discover and subscribe to home-style tiffin services based on their personal food preferences.

The platform also allows homemakers and small food vendors to onboard as service providers and offer meal subscriptions to nearby users.

Unlike generic food delivery apps, TiffinAI focuses on personalized tiffin matching, making it easier for users to find meals that suit their taste, budget, and lifestyle.

🎯 Problem Statement

The local tiffin ecosystem still faces several practical issues:

No centralized platform to discover nearby tiffin providers
Heavy dependency on word-of-mouth recommendations
Difficulty in judging food quality before subscribing
No personalization based on:
spice preference
oil level
cuisine style
budget
Limited digital support for small-scale home food businesses
💡 Proposed Solution

TiffinAI addresses these problems by offering:

📍 Location-based tiffin discovery
🍛 Personalized provider recommendations
🧾 Subscription-based meal ordering
⭐ Structured review system
🏠 Provider onboarding for homemakers and vendors

The platform is designed as a scalable food-tech system where users can find the right tiffin, not just any tiffin.

🎯 Main Goals

- Build a clean and simple food discovery platform
- Support personalized tiffin recommendations
- Enable subscription-based meal ordering
- Provide a better way to connect users with homemade food providers

🛠️ Tech Stack

Frontend

- React
- Vite
- JavaScript
- CSS / PostCSS

Backend _(planned / integrated separately)_

- Strapi CMS
- PostgreSQL
- REST API

📂 Folder Structure

```bash
nearby-homemade/
│
├── src/
│   ├── components/       # Reusable UI components
│   ├── helpers/          # Helper functions / utility logic
│   ├── screens/          # Main pages / screens
│   ├── styles/           # Global and custom styles
│   ├── App.jsx           # Main app component
│   ├── Context.js        # Global context / state
│   ├── main.jsx          # Entry point
│   ├── reportWebVitals.js
│   └── Router.js         # App routes
│
├── .env                  # Environment variables
├── .gitignore
├── .prettierrc.js
├── AGENTS.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
└── vite.config.js

⚙️ Getting Started

Follow these steps to run the project locally.

1. Clone the repository
git clone https://github.com/ymodi622/nearby-homemade.git
cd nearby-homemade
2. Install dependencies
npm install
3. Start the development server
npm run dev
4. Open in browser

Vite will usually run on:

http://localhost:5173
```
