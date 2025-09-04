import axios from 'axios';

const HACKERRANK_USERNAME = import.meta.env.VITE_HACKERRANK_USERNAME || 'your-hackerrank-username';

// Note: HackerRank doesn't provide a public API for user data
// This utility uses web scraping techniques or alternative methods

export const fetchHackerRankData = async (username = HACKERRANK_USERNAME) => {
  try {
    // Since HackerRank doesn't have a public API, we'll return mock data
    // In a real implementation, you might use web scraping or unofficial APIs
    
    console.log(`Fetching HackerRank data for ${username} - Using mock data`);
    
    // Mock data structure based on HackerRank profile information
    return {
      username: username,
      profile: {
        name: 'Developer Name',
        country: 'Your Country',
        school: 'Your School/University',
        company: 'Your Company'
      },
      badges: [
        { name: 'Problem Solving', level: 'Gold', stars: 5 },
        { name: 'Java', level: 'Silver', stars: 4 },
        { name: 'Python', level: 'Gold', stars: 5 },
        { name: 'SQL', level: 'Bronze', stars: 3 },
        { name: 'JavaScript', level: 'Silver', stars: 4 }
      ],
      certifications: [
        {
          name: 'Problem Solving (Intermediate)',
          issued_date: '2024-01-15',
          certificate_url: `https://www.hackerrank.com/certificates/${username}_problem_solving`
        },
        {
          name: 'Python (Basic)',
          issued_date: '2023-12-10',
          certificate_url: `https://www.hackerrank.com/certificates/${username}_python`
        }
      ],
      statistics: {
        problems_solved: 150,
        rank: 45234,
        score: 2847,
        submissions: 456
      },
      skills: {
        'Problem Solving': { score: 2156, rank: 23456, max_score: 2500 },
        'Python': { score: 300, rank: 12345, max_score: 300 },
        'Java': { score: 280, rank: 15678, max_score: 300 },
        'SQL': { score: 140, rank: 34567, max_score: 300 },
        'JavaScript': { score: 250, rank: 18901, max_score: 300 }
      }
    };
  } catch (error) {
    console.error('Error fetching HackerRank data:', error);
    return {
      username: username,
      profile: null,
      badges: [],
      certifications: [],
      statistics: {
        problems_solved: 0,
        rank: 0,
        score: 0,
        submissions: 0
      },
      skills: {}
    };
  }
};

// Alternative method using unofficial HackerRank API (if available)
export const fetchHackerRankBadges = async (username = HACKERRANK_USERNAME) => {
  try {
    // This would require an unofficial API or web scraping service
    // For demonstration, returning mock data
    
    return [
      {
        name: 'Problem Solving',
        level: 'Gold',
        stars: 5,
        badge_url: `https://hr-avatars.s3.amazonaws.com/badges/problem-solving-gold.png`
      },
      {
        name: 'Python',
        level: 'Gold',
        stars: 5,
        badge_url: `https://hr-avatars.s3.amazonaws.com/badges/python-gold.png`
      }
    ];
  } catch (error) {
    console.error('Error fetching HackerRank badges:', error);
    return [];
  }
};

// Get HackerRank profile URL
export const getHackerRankProfileUrl = (username = HACKERRANK_USERNAME) => {
  return `https://www.hackerrank.com/${username}`;
};

// Format skill score for display
export const formatSkillLevel = (score, maxScore) => {
  const percentage = (score / maxScore) * 100;
  if (percentage >= 80) return 'Expert';
  if (percentage >= 60) return 'Advanced';
  if (percentage >= 40) return 'Intermediate';
  if (percentage >= 20) return 'Basic';
  return 'Beginner';
};
