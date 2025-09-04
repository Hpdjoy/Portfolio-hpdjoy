import React, { useState, useEffect } from 'react';
import { fetchGitHubData } from '../utils/fetchGitHub';
import { fetchLeetCodeData } from '../utils/fetchLeetCode';

const CodingStats = () => {
  const [githubData, setGithubData] = useState(null);
  const [leetcodeData, setLeetcodeData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [github, leetcode] = await Promise.all([
          fetchGitHubData(),
          fetchLeetCodeData()
        ]);
        setGithubData(github);
        setLeetcodeData(leetcode);
      } catch (error) {
        console.error('Error fetching coding stats:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <section id="stats" className="relative py-20 bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-gray-900 dark:via-purple-900/10 dark:to-indigo-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl px-8 py-4 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
              <span className="text-lg font-medium text-gray-700 dark:text-gray-300">Loading coding stats...</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const stats = [
    {
      label: 'GitHub Repositories',
      value: githubData?.public_repos || 0,
      icon: '📚',
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Public repositories'
    },
    {
      label: 'Total Stars',
      value: githubData?.total_stars || 0,
      icon: '⭐',
      gradient: 'from-yellow-500 to-orange-500',
      description: 'Stars received'
    },
    {
      label: 'Followers',
      value: githubData?.followers || 0,
      icon: '👥',
      gradient: 'from-green-500 to-emerald-500',
      description: 'GitHub followers'
    },
    {
      label: 'LeetCode Solved',
      value: leetcodeData?.totalSolved || 0,
      icon: '🧩',
      gradient: 'from-purple-500 to-pink-500',
      description: 'Problems solved'
    },
    {
      label: 'Easy Problems',
      value: leetcodeData?.easySolved || 0,
      icon: '🟢',
      gradient: 'from-green-400 to-green-600',
      description: 'Easy level'
    },
    {
      label: 'Medium Problems',
      value: leetcodeData?.mediumSolved || 0,
      icon: '🟡',
      gradient: 'from-yellow-400 to-yellow-600',
      description: 'Medium level'
    },
    {
      label: 'Hard Problems',
      value: leetcodeData?.hardSolved || 0,
      icon: '🔴',
      gradient: 'from-red-400 to-red-600',
      description: 'Hard level'
    },
    {
      label: 'Ranking',
      value: leetcodeData?.ranking || 'N/A',
      icon: '🏆',
      gradient: 'from-indigo-500 to-purple-500',
      description: 'Global ranking'
    }
  ];

  return (
    <section id="stats" className="relative py-20 overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50 dark:from-gray-900 dark:via-purple-900/10 dark:to-indigo-900/10">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200/20 to-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-indigo-200/20 to-pink-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 border border-purple-200/50 dark:border-purple-700/50 mb-6">
            <span className="text-sm font-medium text-purple-700 dark:text-purple-300">📊 Coding Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent mb-6">
            My Coding Stats
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real-time statistics from my coding journey across platforms
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="group bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 animate-fade-in-up"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className="text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <div className="mb-2">
                  <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-1`}>
                    {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.description}
                  </p>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full transition-all duration-1000 ease-out`}
                    style={{
                      width: typeof stat.value === 'number' && stat.value > 0 
                        ? `${Math.min((stat.value / Math.max(...stats.filter(s => typeof s.value === 'number').map(s => s.value))) * 100, 100)}%`
                        : '0%',
                      animationDelay: `${index * 0.2}s`
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Activity Chart Placeholder */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 dark:border-gray-700/50 shadow-xl animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Coding Activity
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Recent contributions and problem-solving patterns
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* GitHub Activity */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">GitHub</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Open source contributions</p>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600 dark:text-green-400 font-medium">Active</span>
              </div>
            </div>

            {/* LeetCode Activity */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">LC</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">LeetCode</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Algorithm practice</p>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-orange-600 dark:text-orange-400 font-medium">Solving</span>
              </div>
            </div>

            {/* Overall Progress */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Progress</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Overall growth</p>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">Growing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodingStats;
