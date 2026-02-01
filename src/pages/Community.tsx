import React, { useState } from "react";
import { mockCommunityPosts, mockLeaderboard } from "@/services/mockData";
import { Heart, MessageCircle, Share2, Trophy, Flame, Plus } from "lucide-react";

const Community: React.FC = () => {
  const [posts, setPosts] = useState(mockCommunityPosts);

  const handleLike = (postId: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold">Community</h1>
          <p className="text-base-content/60 mt-1">Connect with fellow learners</p>
        </div>
        <button className="btn btn-primary gap-2"><Plus className="w-4 h-4" />Create Post</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="card bg-base-100 border border-base-200 shadow-sm">
              <div className="card-body">
                <div className="flex items-center gap-3 mb-3">
                  <div className="avatar"><div className="w-10 rounded-full"><img src={post.author.avatar} alt={post.author.name} /></div></div>
                  <div>
                    <div className="font-medium">{post.author.name}</div>
                    <div className="text-xs text-base-content/60">{post.author.level} • {post.timestamp}</div>
                  </div>
                </div>
                <p className="text-base-content/80">{post.content}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {post.tags.map((tag) => (<span key={tag} className="badge badge-outline badge-sm">{tag}</span>))}
                </div>
                <div className="flex items-center gap-6 mt-4 pt-4 border-t border-base-200">
                  <button onClick={() => handleLike(post.id)} className="btn btn-ghost btn-sm gap-1"><Heart className="w-4 h-4" />{post.likes}</button>
                  <button className="btn btn-ghost btn-sm gap-1"><MessageCircle className="w-4 h-4" />{post.comments}</button>
                  <button className="btn btn-ghost btn-sm gap-1"><Share2 className="w-4 h-4" />Share</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card bg-base-100 border border-base-200 shadow-sm h-fit">
          <div className="card-body">
            <h3 className="card-title text-lg font-heading"><Trophy className="w-5 h-5 text-warning" />Leaderboard</h3>
            <div className="space-y-3 mt-2">
              {mockLeaderboard.map((entry) => (
                <div key={entry.rank} className="flex items-center gap-3">
                  <span className={`font-bold w-6 ${entry.rank <= 3 ? "text-warning" : "text-base-content/60"}`}>#{entry.rank}</span>
                  <div className="avatar"><div className="w-8 rounded-full"><img src={entry.avatar} alt={entry.name} /></div></div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{entry.name}</div>
                    <div className="text-xs text-base-content/60">{entry.points} pts</div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-orange-500"><Flame className="w-3 h-3" />{entry.streak}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
