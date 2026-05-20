'use client';

import { useState } from 'react';
import { Search, TrendingUp, Users, MapPin } from 'lucide-react';

const TRENDING = [
  { tag: 'groceries', posts: '2.4K', trend: '+12%' },
  { tag: 'savings', posts: '1.8K', trend: '+8%' },
  { tag: 'investing', posts: '1.2K', trend: '+15%' },
  { tag: 'budgeting', posts: '890', trend: '+5%' },
];

const SUGGESTED = [
  { username: 'sarah_saves', followers: '12K', bio: 'Saving my way to financial freedom' },
  { username: 'crypto_carl', followers: '8.5K', bio: 'DCA every day' },
  { username: 'frugal_fan', followers: '5.2K', bio: 'Couponer turned investor' },
];

export default function ExplorePage() {
  const [search, setSearch] = useState('');

  return (
    <div className="max-w-lg mx-auto">
      {/* Search */}
      <div className="p-4 bg-white border-b border-gray-100 sticky top-14 md:top-0 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-dark/40" />
          <input
            type="text"
            placeholder="Search users, stores, tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-light border-0 text-sm focus:outline-none focus:ring-2 focus:ring-coral/50"
          />
        </div>
      </div>

      {/* Trending */}
      <div className="p-4">
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-coral" />
          Trending Now
        </h2>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {TRENDING.map((item) => (
            <div key={item.tag} className="flex-shrink-0 bg-white rounded-xl px-4 py-3 border border-gray-100 min-w-[120px]">
              <p className="font-semibold text-sm">#{item.tag}</p>
              <p className="text-xs text-dark/50">{item.posts} posts</p>
              <p className="text-xs text-teal font-medium">{item.trend}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 mb-6">
        <h2 className="font-semibold mb-3">Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { name: 'Groceries', emoji: '🛒', count: '3.2K' },
            { name: 'Electronics', emoji: '📱', count: '1.1K' },
            { name: 'Fashion', emoji: '👕', count: '890' },
            { name: 'Home', emoji: '🏠', count: '654' },
          ].map((cat) => (
            <div key={cat.name} className="bg-white rounded-xl p-4 border border-gray-100">
              <span className="text-2xl mb-2 block">{cat.emoji}</span>
              <p className="font-semibold text-sm">{cat.name}</p>
              <p className="text-xs text-dark/50">{cat.count} posts</p>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested Users */}
      <div className="px-4 pb-6">
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <Users className="h-5 w-5 text-yellow" />
          Suggested For You
        </h2>
        <div className="space-y-3">
          {SUGGESTED.map((user) => (
            <div key={user.username} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-coral to-teal flex items-center justify-center text-white font-semibold">
                {user.username[0].toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">@{user.username}</p>
                <p className="text-xs text-dark/50">{user.bio}</p>
                <p className="text-xs text-dark/40">{user.followers} followers</p>
              </div>
              <button className="px-3 py-1.5 text-sm font-medium text-coral border border-coral rounded-lg hover:bg-coral/5">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}