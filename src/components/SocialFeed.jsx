import React, { useState, useEffect } from 'react';
import { fetchYouTubeData } from '../utils/fetchYouTube';
import { fetchGitHubActivity } from '../utils/fetchGitHub';

const SocialFeed = () => {
  const [youtubeVideos, setYoutubeVideos] = useState([]);
  const [githubActivity, setGithubActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSocialData = async () => {
      try {
        const [youtubeData, githubData] = await Promise.all([
          fetchYouTubeData(),
          fetchGitHubActivity()
        ]);
        setYoutubeVideos(youtubeData);
        setGithubActivity(githubData);
      } catch (error) {
        console.error('Error fetching social feed data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSocialData();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Latest updates from YouTube and GitHub
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* YouTube Videos Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Latest YouTube Videos
            </h3>
            <div className="space-y-6">
              {youtubeVideos.length > 0 ? (
                youtubeVideos.slice(0, 3).map((video, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex space-x-4">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-24 h-18 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                          {video.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                          {video.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(video.publishedAt).toLocaleDateString()}
                          </span>
                          <a
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium text-sm"
                          >
                            Watch →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">No YouTube videos found</p>
                </div>
              )}
            </div>
          </div>

          {/* GitHub Activity Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              GitHub Activity
            </h3>
            <div className="space-y-4">
              {githubActivity.length > 0 ? (
                githubActivity.slice(0, 5).map((activity, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 hover:shadow-md transition-shadow duration-300">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {activity.type}
                          </span>
                          <span className="text-gray-600 dark:text-gray-300 ml-2">
                            in {activity.repo}
                          </span>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(activity.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">No recent GitHub activity</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;
