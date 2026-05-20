'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Badge } from '@/components/ui';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';
import { Heart, MessageCircle, Bookmark, Share2 } from 'lucide-react';

const MOCK_POSTS = [
  {
    id: '1',
    user: { id: '1', username: 'sarah_saves', avatar: '', bio: '', email: '', total_savings: 0, total_invested: 0, followers_count: 234, following_count: 156, wallet_address: '' },
    images: ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=400'],
    caption: 'Saved $12.50 at Whole Foods today! The organic milk was way cheaper here. #savings #groceryshopping',
    original_price: 24.99,
    saved_price: 12.49,
    savings: 12.50,
    crypto_earned: 0.0075,
    store_name: 'Whole Foods',
    location: 'Brooklyn, NY',
    likes: 47,
    comments: 12,
    saves: 23,
    is_liked: false,
    is_saved: false,
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: '2',
    user: { id: '2', username: 'mike_investor', avatar: '', bio: '', email: '', total_savings: 0, total_invested: 0, followers_count: 892, following_count: 234, wallet_address: '' },
    images: ['https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400'],
    caption: 'Trader Joe\'s haul! Another $8.23 saved and invested. My crypto is growing! #traderjoes #investing',
    original_price: 45.67,
    saved_price: 37.44,
    savings: 8.23,
    crypto_earned: 0.0049,
    store_name: 'Trader Joe\'s',
    location: 'Austin, TX',
    likes: 124,
    comments: 34,
    saves: 67,
    is_liked: true,
    is_saved: false,
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: '3',
    user: { id: '3', username: 'emma_frugal', avatar: '', bio: '', email: '', total_savings: 0, total_invested: 0, followers_count: 567, following_count: 321, wallet_address: '' },
    images: ['https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400'],
    caption: 'Costco run complete! Saved $23.40 on this haul. The change adds up fast! #costco #savingsjourney',
    original_price: 156.80,
    saved_price: 133.40,
    savings: 23.40,
    crypto_earned: 0.0140,
    store_name: 'Costco',
    location: 'Denver, CO',
    likes: 203,
    comments: 56,
    saves: 98,
    is_liked: false,
    is_saved: true,
    created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
];

export default function FeedPage() {
  const { data: healthData } = useQuery({
    queryKey: ['health'],
    queryFn: api.health,
    retry: false,
  });

  return (
    <div className="max-w-xl mx-auto">
      {/* Stories Carousel */}
      <div className="bg-white border-b border-gray-100 p-4">
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {['alex', 'jamie', 'taylor', 'jordan', 'casey'].map((name, i) => (
            <div key={name} className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-coral to-yellow p-0.5">
                <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                  <span className="text-lg font-semibold text-coral">{name[0].toUpperCase()}</span>
                </div>
              </div>
              <span className="text-xs text-dark/70">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Posts */}
      <div className="divide-y divide-gray-100">
        {MOCK_POSTS.map((post) => (
          <article key={post.id} className="bg-white">
            {/* Post Header */}
            <div className="flex items-center gap-3 p-4">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-coral to-teal flex items-center justify-center text-white font-semibold">
                {post.user.username[0].toUpperCase()}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">{post.user.username}</p>
                <p className="text-xs text-dark/50">{post.store_name} • {post.location}</p>
              </div>
            </div>

            {/* Post Image */}
            <div className="relative aspect-square bg-gray-100">
              <img
                src={post.images[0]}
                alt="Receipt"
                className="w-full h-full object-cover"
              />
              <Badge variant="teal" className="absolute bottom-3 right-3">
                +{formatCurrency(post.crypto_earned)} crypto
              </Badge>
            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 text-dark hover:text-coral transition-colors">
                  <Heart className="h-6 w-6" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center gap-1.5 text-dark hover:text-coral transition-colors">
                  <MessageCircle className="h-6 w-6" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </button>
                <button className="text-dark hover:text-coral transition-colors">
                  <Share2 className="h-6 w-6" />
                </button>
              </div>
              <button className="text-dark hover:text-coral transition-colors">
                <Bookmark className="h-6 w-6" />
              </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-4">
              <p className="font-semibold text-sm mb-1">Saved {formatCurrency(post.savings)}</p>
              <p className="text-sm text-dark/70">
                <span className="font-semibold">{formatCurrency(post.original_price)}</span>
                <span className="mx-1">→</span>
                <span className="text-teal font-semibold">{formatCurrency(post.saved_price)}</span>
              </p>
              <p className="mt-2 text-sm text-dark/90">
                <span className="font-semibold">{post.user.username}</span>{' '}
                {post.caption}
              </p>
              <p className="mt-1 text-xs text-dark/40">{formatRelativeTime(post.created_at)}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Backend Status */}
      <div className="p-4 text-center text-xs text-dark/40">
        {healthData ? (
          <span className="text-teal">● Backend connected</span>
        ) : (
          <span className="text-yellow">● Running in demo mode</span>
        )}
      </div>
    </div>
  );
}