import axios from 'axios';

const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || 'your-github-username';
const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN; // Optional, for higher rate limits

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: GITHUB_TOKEN ? {
    'Authorization': `token ${GITHUB_TOKEN}`,
    'Accept': 'application/vnd.github.v3+json'
  } : {
    'Accept': 'application/vnd.github.v3+json'
  }
});

export const fetchGitHubData = async (username = GITHUB_USERNAME) => {
  try {
    const userResponse = await githubApi.get(`/users/${username}`);
    const reposResponse = await githubApi.get(`/users/${username}/repos?sort=updated&per_page=100`);
    
    const userData = userResponse.data;
    const repos = reposResponse.data;
    
    // Calculate total stars across all repos
    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    
    // Get total commits (approximation using recent activity)
    let totalCommits = 0;
    try {
      const eventsResponse = await githubApi.get(`/users/${username}/events`);
      totalCommits = eventsResponse.data.filter(event => event.type === 'PushEvent').length * 5; // Rough estimate
    } catch (error) {
      console.warn('Could not fetch commit data:', error);
    }

    return {
      login: userData.login,
      name: userData.name,
      bio: userData.bio,
      avatar_url: userData.avatar_url,
      public_repos: userData.public_repos,
      followers: userData.followers,
      following: userData.following,
      created_at: userData.created_at,
      updated_at: userData.updated_at,
      totalStars,
      totalCommits,
      repos: repos.slice(0, 6) // Return top 6 repos for projects section
    };
  } catch (error) {
    console.error('Error fetching GitHub data:', error);
    // Return mock data on error
    return {
      login: username,
      name: 'Developer Name',
      bio: 'Passionate developer',
      avatar_url: '',
      public_repos: 0,
      followers: 0,
      following: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      totalStars: 0,
      totalCommits: 0,
      repos: []
    };
  }
};

export const fetchGitHubRepos = async (username = GITHUB_USERNAME) => {
  try {
    const response = await githubApi.get(`/users/${username}/repos?sort=stars&direction=desc&per_page=10`);
    return response.data;
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
};

export const fetchGitHubActivity = async (username = GITHUB_USERNAME) => {
  try {
    const response = await githubApi.get(`/users/${username}/events/public?per_page=10`);
    return response.data.map(event => ({
      type: event.type.replace('Event', ''),
      repo: event.repo.name,
      created_at: event.created_at,
      id: event.id
    }));
  } catch (error) {
    console.error('Error fetching GitHub activity:', error);
    return [];
  }
};
