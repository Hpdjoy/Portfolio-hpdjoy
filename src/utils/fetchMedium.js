import axios from 'axios';

const MEDIUM_USERNAME = import.meta.env.VITE_MEDIUM_USERNAME || 'your-medium-username';

// Medium doesn't have a public API, so we'll use RSS feed parsing
export const fetchMediumArticles = async (username = MEDIUM_USERNAME) => {
  try {
    // Medium RSS feed URL
    const rssUrl = `https://medium.com/feed/@${username}`;
    
    // Use a CORS proxy to fetch the RSS feed
    // Note: In production, you might want to use your own backend for this
    const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    
    const response = await axios.get(proxyUrl);
    
    if (response.data.status !== 'ok') {
      throw new Error('Failed to fetch Medium RSS feed');
    }

    return response.data.items.slice(0, 5).map(item => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      author: item.author,
      thumbnail: item.thumbnail,
      description: item.description.replace(/<[^>]*>/g, '').substring(0, 150) + '...',
      content: item.content,
      categories: item.categories || [],
      guid: item.guid
    }));
  } catch (error) {
    console.error('Error fetching Medium articles:', error);
    // Return mock data on error
    return [
      {
        title: 'Building Modern Web Applications with React',
        link: `https://medium.com/@${username}/building-modern-web-applications`,
        pubDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        author: username,
        thumbnail: 'https://via.placeholder.com/300x200?text=Article+Thumbnail',
        description: 'Learn how to build scalable and maintainable web applications using React and modern development practices...',
        categories: ['React', 'JavaScript', 'Web Development']
      },
      {
        title: 'The Future of Web Development',
        link: `https://medium.com/@${username}/future-of-web-development`,
        pubDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        author: username,
        thumbnail: 'https://via.placeholder.com/300x200?text=Article+Thumbnail',
        description: 'Exploring emerging trends and technologies that will shape the future of web development...',
        categories: ['Technology', 'Future', 'Web Development']
      }
    ];
  }
};

// Alternative RSS parser for better compatibility
export const parseMediumRSS = async (username = MEDIUM_USERNAME) => {
  try {
    const rssUrl = `https://medium.com/feed/@${username}`;
    
    // Using AllOrigins as a CORS proxy
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`;
    
    const response = await axios.get(proxyUrl);
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(response.data.contents, 'text/xml');
    
    const items = xmlDoc.querySelectorAll('item');
    const articles = [];
    
    items.forEach((item, index) => {
      if (index < 5) { // Limit to 5 articles
        const title = item.querySelector('title')?.textContent;
        const link = item.querySelector('link')?.textContent;
        const pubDate = item.querySelector('pubDate')?.textContent;
        const description = item.querySelector('description')?.textContent;
        const categories = Array.from(item.querySelectorAll('category')).map(cat => cat.textContent);
        
        articles.push({
          title,
          link,
          pubDate,
          description: description?.replace(/<[^>]*>/g, '').substring(0, 150) + '...',
          categories
        });
      }
    });
    
    return articles;
  } catch (error) {
    console.error('Error parsing Medium RSS:', error);
    return [];
  }
};
