import axios from 'axios';

const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const YOUTUBE_CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID || 'your-channel-id';

export const fetchYouTubeData = async (channelId = YOUTUBE_CHANNEL_ID) => {
  try {
    if (!YOUTUBE_API_KEY) {
      console.warn('YouTube API key not provided. Using mock data.');
      // Return mock data when API key is not available
      return [
        {
          title: 'How to Build a Portfolio Website',
          description: 'In this video, I show you how to create a stunning portfolio website...',
          thumbnail: 'https://via.placeholder.com/320x180?text=Video+Thumbnail',
          publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
          url: 'https://youtube.com/watch?v=example1'
        },
        {
          title: 'JavaScript Tips and Tricks',
          description: 'Learn some advanced JavaScript techniques that will improve your code...',
          thumbnail: 'https://via.placeholder.com/320x180?text=Video+Thumbnail',
          publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
          url: 'https://youtube.com/watch?v=example2'
        },
        {
          title: 'React Best Practices',
          description: 'Discover the best practices for building React applications in 2025...',
          thumbnail: 'https://via.placeholder.com/320x180?text=Video+Thumbnail',
          publishedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(), // 21 days ago
          url: 'https://youtube.com/watch?v=example3'
        }
      ];
    }

    // Fetch channel uploads playlist
    const channelResponse = await axios.get('https://www.googleapis.com/youtube/v3/channels', {
      params: {
        part: 'contentDetails',
        id: channelId,
        key: YOUTUBE_API_KEY
      }
    });

    if (!channelResponse.data.items || channelResponse.data.items.length === 0) {
      throw new Error('Channel not found');
    }

    const uploadsPlaylistId = channelResponse.data.items[0].contentDetails.relatedPlaylists.uploads;

    // Fetch recent videos from uploads playlist
    const videosResponse = await axios.get('https://www.googleapis.com/youtube/v3/playlistItems', {
      params: {
        part: 'snippet',
        playlistId: uploadsPlaylistId,
        maxResults: 10,
        key: YOUTUBE_API_KEY
      }
    });

    return videosResponse.data.items.map(item => ({
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default?.url,
      publishedAt: item.snippet.publishedAt,
      url: `https://www.youtube.com/watch?v=${item.snippet.resourceId.videoId}`,
      videoId: item.snippet.resourceId.videoId
    }));

  } catch (error) {
    console.error('Error fetching YouTube data:', error);
    // Return empty array on error
    return [];
  }
};

export const fetchYouTubeChannelStats = async (channelId = YOUTUBE_CHANNEL_ID) => {
  try {
    if (!YOUTUBE_API_KEY) {
      console.warn('YouTube API key not provided. Using mock data.');
      return {
        subscriberCount: '1.2K',
        videoCount: 45,
        viewCount: '150K',
        channelTitle: 'Your Channel Name'
      };
    }

    const response = await axios.get('https://www.googleapis.com/youtube/v3/channels', {
      params: {
        part: 'statistics,snippet',
        id: channelId,
        key: YOUTUBE_API_KEY
      }
    });

    if (!response.data.items || response.data.items.length === 0) {
      throw new Error('Channel not found');
    }

    const channel = response.data.items[0];
    return {
      subscriberCount: channel.statistics.subscriberCount,
      videoCount: channel.statistics.videoCount,
      viewCount: channel.statistics.viewCount,
      channelTitle: channel.snippet.title
    };

  } catch (error) {
    console.error('Error fetching YouTube channel stats:', error);
    return {
      subscriberCount: '0',
      videoCount: 0,
      viewCount: '0',
      channelTitle: 'Your Channel'
    };
  }
};
