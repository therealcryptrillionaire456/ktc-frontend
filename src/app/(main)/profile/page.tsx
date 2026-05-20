'use client';

import { useState } from 'react';
import { Settings, Grid3X3, Bookmark, PieChart } from 'lucide-react';
import { Avatar, Button, Badge } from '@/components/ui';

const MOCK_USER = {
  id: '1',
  username: 'you_saved',
  email: 'you@example.com',
  avatar: '',
  bio: 'Saving every penny, investing in the future. 🚀',
  wallet_address: '7xK...9pL2',
  total_savings: 127.43,
  total_invested: 89.50,
  followers_count: 234,
  following_count: 156,
};

const MOCK_POSTS = [
  { id: '1', images: ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=300'], likes: 47 },
  { id: '2', images: ['https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=300'], likes: 124 },
  { id: '3', images: ['https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=300'], likes: 203 },
  { id: '4', images: ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=300'], likes: 89 },
  { id: '5', images: ['https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=300'], likes: 156 },
  { id: '6', images: ['https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=300'], likes: 78 },
];

const TABS = [
  { id: 'posts', label: 'Posts', icon: Grid3X3 },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'portfolio', label: 'Portfolio', icon: PieChart },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('posts');
  const user = MOCK_USER;

  return (
    <div className="max-w-lg mx-auto">
      {/* Profile Header */}
      <div className="bg-white p-6">
        <div className="flex items-start gap-4 mb-6">
          <Avatar src={user.avatar} alt={user.username} className="h-20 w-20 text-xl" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold">@{user.username}</h1>
              <Badge variant="teal">PRO</Badge>
            </div>
            <p className="text-sm text-dark/60 mb-2">{user.bio}</p>
            <p className="text-xs text-dark/40 font-mono">{user.wallet_address}</p>
          </div>
          <button className="p-2 text-dark/40 hover:text-dark">
            <Settings className="h-5 w-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="flex justify-around py-4 border-t border-b border-gray-100 mb-4">
          <div className="text-center">
            <p className="text-xl font-bold">{MOCK_POSTS.length}</p>
            <p className="text-xs text-dark/50">Posts</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold">{user.followers_count}</p>
            <p className="text-xs text-dark/50">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold">{user.following_count}</p>
            <p className="text-xs text-dark/50">Following</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-teal">${user.total_savings}</p>
            <p className="text-xs text-dark/50">Saved</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1">Edit Profile</Button>
          <Button className="flex-1">Share Profile</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-14 md:top-0 z-10">
        <div className="flex">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id ? 'border-coral text-coral' : 'border-transparent text-dark/50'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white min-h-[300px]">
        {activeTab === 'posts' && (
          <div className="grid grid-cols-3 gap-1 p-1">
            {MOCK_POSTS.map((post) => (
              <div key={post.id} className="aspect-square bg-gray-100 relative">
                <img src={post.images[0]} alt="" className="w-full h-full object-cover" />
                <div className="absolute bottom-1 right-1 flex items-center gap-0.5 text-white text-xs">
                  <span>♥</span>
                  <span>{post.likes}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="grid grid-cols-3 gap-1 p-1">
            {MOCK_POSTS.slice(0, 3).map((post) => (
              <div key={post.id} className="aspect-square bg-gray-100 relative">
                <img src={post.images[0]} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
            <div className="col-span-3 p-8 text-center text-sm text-dark/40">
              More saved items...
            </div>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="p-6">
            <div className="text-center py-8">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal to-coral flex items-center justify-center">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="font-semibold mb-2">0.0538 SOL</h3>
              <p className="text-sm text-dark/50">≈ $94.25 USD</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}