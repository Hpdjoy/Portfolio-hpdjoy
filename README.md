# Portfolio Aggregator

A full-stack personal portfolio web application that aggregates and displays live data from multiple platforms including GitHub, LeetCode, YouTube, Twitter (X), Dev.to, Medium, and more.

## 🚀 Features

- **Multi-Platform Integration**: Fetch data from GitHub, LeetCode, YouTube, Dev.to, Medium, Twitter, and HackerRank
- **Responsive Design**: Built with Tailwind CSS for mobile-first responsive design
- **Dark/Light Theme**: Toggle between dark and light modes with system preference detection
- **Real-time Data**: Live updates from various platforms via their APIs
- **Modern Tech Stack**: React, Tailwind CSS, Vite for fast development and building
- **SEO Optimized**: Meta tags and semantic HTML for better search engine visibility

## 🛠️ Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, Vite
- **APIs**: GitHub API, YouTube Data API, Dev.to API, Twitter API v2
- **Styling**: Tailwind CSS with custom theme and dark mode support
- **Build Tool**: Vite for fast development and production builds

## 📁 Project Structure

```
portfolio-aggregator/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── Header.jsx     # Navigation header with theme toggle
│   │   ├── Hero.jsx       # Landing section with profile info
│   │   ├── About.jsx      # About section
│   │   ├── CodingStats.jsx # GitHub & LeetCode statistics
│   │   ├── Projects.jsx   # GitHub repositories showcase
│   │   ├── BlogContent.jsx # Articles from Dev.to, Medium, etc.
│   │   ├── SocialFeed.jsx # Social media content
│   │   └── Contact.jsx    # Contact information and form
│   ├── contexts/          # React contexts
│   │   └── ThemeContext.jsx # Dark/light theme management
│   ├── utils/             # API utility functions
│   │   ├── fetchGitHub.js # GitHub API integration
│   │   ├── fetchLeetCode.js # LeetCode data fetching
│   │   ├── fetchYouTube.js # YouTube Data API
│   │   ├── fetchDevTo.js  # Dev.to API integration
│   │   ├── fetchMedium.js # Medium RSS feed parsing
│   │   ├── fetchTwitter.js # Twitter API v2
│   │   └── fetchHackerRank.js # HackerRank data (mock)
│   ├── App.jsx           # Main application component
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles with Tailwind
├── .env                  # Environment variables (API keys)
├── tailwind.config.js    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
├── vite.config.js        # Vite configuration
└── package.json          # Dependencies and scripts
```

## 🔧 Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Environment Setup

Update `.env` with your actual values:

```env
# Personal Information
REACT_APP_PORTFOLIO_NAME=Your Name
REACT_APP_PORTFOLIO_EMAIL=your.email@example.com
REACT_APP_PORTFOLIO_TAGLINE=Full Stack Developer & Content Creator

# GitHub (Required for most features)
REACT_APP_GITHUB_USERNAME=your-github-username
REACT_APP_GITHUB_TOKEN=your-github-personal-access-token

# YouTube (Optional)
REACT_APP_YOUTUBE_API_KEY=your-youtube-api-key
REACT_APP_YOUTUBE_CHANNEL_ID=your-youtube-channel-id

# Twitter/X (Optional)
REACT_APP_TWITTER_BEARER_TOKEN=your-twitter-bearer-token

# Dev.to (Optional)
REACT_APP_DEVTO_USERNAME=your-devto-username
```

### 3. Run the Application

```bash
# Development server
npm run dev

# Build for production
npm run build
```

## 🎨 Key Features

- **Theme Toggle**: Dark/light mode with system preference detection
- **Multi-Platform Data**: Aggregates from GitHub, LeetCode, YouTube, Dev.to, Medium, Twitter
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Updates**: Live data fetching from various APIs
- **Error Handling**: Graceful fallbacks when APIs are unavailable

Built with ❤️ using React, Tailwind CSS, and Vite+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
