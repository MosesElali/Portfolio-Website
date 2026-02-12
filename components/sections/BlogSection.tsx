"use client";

import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { blogPosts } from "@/lib/data";

interface BlogSectionProps {
  onPostClick: (postId: string) => void;
}

export default function BlogSection({ onPostClick }: BlogSectionProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeader title="Blog" />
      <div className="space-y-6">
        {blogPosts.map((post) => (
          <div
            key={post.id}
            onClick={() => onPostClick(post.id)}
            className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8 cursor-pointer hover:border-cyan-400/60 hover:bg-slate-800/70 transition-all group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                  <span className="text-cyan-400 font-mono text-sm">Reflection</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-200 mb-3 group-hover:text-cyan-300 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-400 mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span>📖 {post.readTime}</span>
                  <span>•</span>
                  <span>{post.category}</span>
                </div>
              </div>
              <div className="text-cyan-400 group-hover:translate-x-1 transition-transform">
                →
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
