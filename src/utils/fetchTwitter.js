import axios from 'axios';

const TWITTER_BEARER_TOKEN = import.meta.env.VITE_TWITTER_BEARER_TOKEN;
const TWITTER_USERNAME = import.meta.env.VITE_TWITTER_USERNAME || 'hpdjoy';
const TWITTER_API_BASE = 'https://api.twitter.com/2';

// Note: Due to Twitter API v2 CORS restrictions, direct browser requests are blocked.
// This implementation provides fallback mock data and suggests using a proxy server.

export const fetchTwitterUser = async (username = TWITTER_USERNAME) => {
  if (!TWITTER_BEARER_TOKEN) {
    console.warn('Twitter Bearer Token not provided. Using mock data.');
    return createMockUserData();
  }

  try {
    // This will likely fail due to CORS, but we'll try anyway
    const response = await axios.get(`${TWITTER_API_BASE}/users/by/username/${username}`, {
      headers: {
        'Authorization': `Bearer ${TWITTER_BEARER_TOKEN}`,
        'Content-Type': 'application/json'
      },
      params: {
        'user.fields': 'created_at,description,entities,id,location,name,pinned_tweet_id,profile_image_url,protected,public_metrics,url,username,verified,verified_type'
      }
    });

    return response.data.data;
  } catch (error) {
    console.error('Error fetching Twitter user (likely CORS issue):', error.message);
    console.info('Falling back to mock data. To fix this, set up a backend proxy server.');
    return createMockUserData();
  }
};

export const fetchTwitterTweets = async (username = TWITTER_USERNAME) => {
  if (!TWITTER_BEARER_TOKEN) {
    console.warn('Twitter Bearer Token not provided. Using mock data.');
    return createMockTweets();
  }

  try {
    // This will likely fail due to CORS, but we'll try anyway
    const userResponse = await axios.get(`${TWITTER_API_BASE}/users/by/username/${username}`, {
      headers: {
        'Authorization': `Bearer ${TWITTER_BEARER_TOKEN}`,
        'Content-Type': 'application/json'
      }
    });

    const userId = userResponse.data.data.id;

    const tweetsResponse = await axios.get(`${TWITTER_API_BASE}/users/${userId}/tweets`, {
      headers: {
        'Authorization': `Bearer ${TWITTER_BEARER_TOKEN}`,
        'Content-Type': 'application/json'
      },
      params: {
        max_results: 5,
        'tweet.fields': 'created_at,public_metrics,context_annotations,entities',
        exclude: 'retweets,replies'
      }
    });

    return tweetsResponse.data.data || [];
  } catch (error) {
    console.error('Error fetching Twitter tweets (likely CORS issue):', error.message);
    console.info('Falling back to mock data. To fix this, set up a backend proxy server.');
    return createMockTweets();
  }
};

// Mock data functions
function createMockUserData() {
  return {
    id: '1234567890',
    username: TWITTER_USERNAME,
    name: 'Harsha Prasad Joy',
    description: 'Full Stack Developer & Content Creator 🚀 Building amazing web applications',
    public_metrics: {
      followers_count: 1250,
      following_count: 856,
      tweet_count: 2341,
      listed_count: 12
    },
    profile_image_url: 'https://pbs.twimg.com/profile_images/placeholder.jpg',
    verified: false,
    created_at: '2018-03-15T12:30:00.000Z'
  };
}

function createMockTweets() {
  return [
    {
      id: '1',
      text: 'Just built an amazing React portfolio with real-time data integration! 🚀 The combination of Vite, Tailwind CSS, and modern APIs creates such a smooth developer experience. #webdev #react #portfolio',
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      public_metrics: { retweet_count: 15, like_count: 87, reply_count: 12, quote_count: 3 },
      author_id: '1234567890'
    },
    {
      id: '2',
      text: 'Working on some cool JavaScript projects today! 💻 Love exploring the ecosystem - from Node.js backend APIs to React frontends. The flexibility of modern frameworks never ceases to amaze me.',
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      public_metrics: { retweet_count: 8, like_count: 64, reply_count: 18, quote_count: 2 },
      author_id: '1234567890'
    },
    {
      id: '3',
      text: 'GitHub stats looking good this month! 📈 Consistency in coding practice really pays off. Whether it\'s solving LeetCode problems or building side projects, every line of code counts.',
      created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      public_metrics: { retweet_count: 5, like_count: 42, reply_count: 9, quote_count: 1 },
      author_id: '1234567890'
    },
    {
      id: '4',
      text: 'Just deployed a new feature using Tailwind CSS! 🎨 The utility-first approach makes styling so much more enjoyable and maintainable. Clean, responsive designs in no time.',
      created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      public_metrics: { retweet_count: 12, like_count: 73, reply_count: 15, quote_count: 4 },
      author_id: '1234567890'
    },
    {
      id: '5',
      text: 'Learning never stops in tech! 📚 Currently diving deep into advanced React patterns and performance optimization. The journey of a developer is all about continuous growth.',
      created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      public_metrics: { retweet_count: 6, like_count: 38, reply_count: 7, quote_count: 1 },
      author_id: '1234567890'
    }
  ];
}

// Alternative: Twitter widget embed approach (no API required)
export const getTwitterEmbedUrl = (username = TWITTER_USERNAME) => {
  return `https://platform.twitter.com/widgets.js`;
};

export const createTwitterWidgetScript = () => {
  const script = document.createElement('script');
  script.src = 'https://platform.twitter.com/widgets.js';
  script.async = true;
  script.charset = 'utf-8';
  return script;
};

// Proxy server suggestion for production use
export const createProxyServerInstructions = () => {
  return `
  To use real Twitter data in production, you'll need to set up a backend proxy server:
  
  1. Create a backend server (Node.js/Express, Python/Flask, etc.)
  2. Store your Twitter Bearer Token securely on the server
  3. Create API endpoints that proxy requests to Twitter API
  4. Update your frontend to call your backend instead of Twitter directly
  
  Example backend endpoint:
  GET /api/twitter/tweets/${username}
  
  This avoids CORS issues and keeps your API keys secure.
  `;
};
