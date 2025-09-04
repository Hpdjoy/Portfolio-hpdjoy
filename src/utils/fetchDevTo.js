import axios from 'axios';

const DEVTO_USERNAME = import.meta.env.VITE_DEVTO_USERNAME || 'your-devto-username';
const DEVTO_API_KEY = import.meta.env.VITE_DEVTO_API_KEY;
const DEVTO_BASE_URL = 'https://dev.to/api';

export const fetchDevToArticles = async (username = DEVTO_USERNAME) => {
  try {
    const headers = DEVTO_API_KEY ? {
      'api-key': DEVTO_API_KEY,
      'Content-Type': 'application/json'
    } : {
      'Content-Type': 'application/json'
    };

    const response = await axios.get(`${DEVTO_BASE_URL}/articles`, {
      params: {
        username: username,
        per_page: 5
      },
      headers
    });

    return response.data.map(article => ({
      id: article.id,
      title: article.title,
      description: article.description,
      url: article.url,
      canonical_url: article.canonical_url,
      cover_image: article.cover_image,
      social_image: article.social_image,
      published_at: article.published_at,
      tags: article.tag_list,
      reading_time_minutes: article.reading_time_minutes,
      public_reactions_count: article.public_reactions_count,
      comments_count: article.comments_count,
      page_views_count: article.page_views_count
    }));
  } catch (error) {
    console.error('Error fetching Dev.to articles:', error);
    return [];
  }
};

export const fetchDevToUser = async (username = DEVTO_USERNAME) => {
  try {
    const response = await axios.get(`${DEVTO_BASE_URL}/users/by_username`, {
      params: { url: username }
    });

    return {
      id: response.data.id,
      username: response.data.username,
      name: response.data.name,
      summary: response.data.summary,
      location: response.data.location,
      website_url: response.data.website_url,
      profile_image: response.data.profile_image,
      github_username: response.data.github_username,
      twitter_username: response.data.twitter_username
    };
  } catch (error) {
    console.error('Error fetching Dev.to user:', error);
    return null;
  }
};
