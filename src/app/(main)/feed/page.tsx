'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useToast } from '@/components/ui/Toast';
import { formatRelativeTime } from '@/lib/utils';
import { Heart, MessageCircle, Bookmark, Share2, Send } from 'lucide-react';

const POST_TYPES = [
  { value: 'purchase_intent', label: 'Purchase Intent', color: 'bg-teal' },
  { value: 'goal_share', label: 'Goal Share', color: 'bg-purple' },
  { value: 'receipt_share', label: 'Receipt Share', color: 'bg-coral' },
] as const;

export default function FeedPage() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [content, setContent] = useState('');
  const [selectedType, setSelectedType] = useState<'purchase_intent' | 'goal_share' | 'receipt_share'>('receipt_share');

  const { data, isLoading, error } = useQuery({
    queryKey: ['feed'],
    queryFn: () => api.feed.list(),
  });

  const createPost = useMutation({
    mutationFn: (payload: { type: string; content: string; metadata?: Record<string, unknown> }) =>
      api.feed.createPost(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      setContent('');
      toast('Post shared successfully!', 'success');
    },
    onError: () => {
      toast('Failed to create post. Please try again.', 'error');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    createPost.mutate({ type: selectedType, content: content.trim(), metadata: {} });
  };

  return (
    <div className="max-w-xl mx-auto">
      {/* Stories Carousel */}
      <div className="bg-white border-b border-gray-100 p-4">
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {['alex', 'jamie', 'taylor', 'jordan', 'casey'].map((name) => (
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

      {/* Post Composer */}
      <div className="bg-white border-b border-gray-100 p-4">
        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full resize-none rounded-xl bg-gray-50 p-3 text-sm text-dark placeholder-dark/40 focus:outline-none focus:ring-2 focus:ring-teal/30"
            rows={3}
            maxLength={500}
          />
          <div className="mt-2 flex items-center justify-between">
            <div className="flex gap-2">
              {POST_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setSelectedType(type.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    selectedType === type.value
                      ? `${type.color} text-white`
                      : 'bg-gray-100 text-dark/60 hover:bg-gray-200'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
            <button
              type="submit"
              disabled={!content.trim() || createPost.isPending}
              className="flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-sm font-medium text-white transition-all hover:bg-teal/90 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
              {createPost.isPending ? 'Sharing...' : 'Share'}
            </button>
          </div>
        </form>
      </div>

      {/* Posts */}
      <div className="divide-y divide-gray-100">
        {isLoading ? (
          // Skeleton loading cards
          [1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full skeleton" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-24 rounded skeleton" />
                  <div className="h-3 w-32 rounded skeleton" />
                </div>
              </div>
              <div className="mt-4 h-64 rounded-xl skeleton" />
              <div className="mt-4 space-y-2">
                <div className="h-4 w-48 rounded skeleton" />
                <div className="h-4 w-36 rounded skeleton" />
              </div>
            </div>
          ))
        ) : error ? (
          // Error state
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <p className="text-sm text-coral mb-3">Failed to load feed</p>
            <button
              onClick={() => queryClient.invalidateQueries({ queryKey: ['feed'] })}
              className="rounded-full bg-teal px-4 py-2 text-sm font-medium text-white hover:bg-teal/90"
            >
              Try Again
            </button>
          </div>
        ) : data?.posts?.length === 0 ? (
          // Empty state
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <p className="text-sm text-dark/60">No posts yet. Be the first to share!</p>
          </div>
        ) : (
          data?.posts?.map((post) => (
            <article key={post.id} className="bg-white">
              {/* Post Header */}
              <div className="flex items-center gap-3 p-4">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-coral to-teal flex items-center justify-center text-white font-semibold">
                  {post.user?.display_name?.[0]?.toUpperCase() || '?'}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{post.user?.display_name || 'Anonymous'}</p>
                  <p className="text-xs text-dark/50">{formatRelativeTime(post.created_at)}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  post.type === 'purchase_intent' ? 'bg-teal/10 text-teal' :
                  post.type === 'goal_share' ? 'bg-purple/10 text-purple' :
                  'bg-coral/10 text-coral'
                }`}>
                  {post.type.replace('_', ' ')}
                </span>
              </div>

              {/* Post Content */}
              <div className="px-4 pb-4">
                <p className="text-sm text-dark/90 whitespace-pre-wrap">{post.content}</p>
              </div>

              {/* Post Actions */}
              <div className="flex items-center justify-between px-4 pb-4">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 text-dark hover:text-coral transition-colors">
                    <Heart className="h-6 w-6" />
                    <span className="text-sm font-medium">{post.likes_count || 0}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-dark hover:text-coral transition-colors">
                    <MessageCircle className="h-6 w-6" />
                    <span className="text-sm font-medium">{post.comments_count || 0}</span>
                  </button>
                  <button className="text-dark hover:text-coral transition-colors">
                    <Share2 className="h-6 w-6" />
                  </button>
                </div>
                <button className="text-dark hover:text-coral transition-colors">
                  <Bookmark className="h-6 w-6" />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}