"use client";

import { useState } from "react";
import { Flag, Heart, Megaphone } from "lucide-react";
import { useApp } from "@/components/AppProvider";

export default function CommunityPage() {
  const { posts, addPost, likePost } = useApp();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [postType, setPostType] = useState<"showcase" | "educational" | "question" | "event">("showcase");
  const [reportNotice, setReportNotice] = useState<string | null>(null);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    addPost({
      author: "You (Dev Preview)",
      postType,
      title: title.trim() || "Creative Update",
      body: body.trim(),
    });
    setTitle("");
    setBody("");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <span className="text-xs font-bold uppercase tracking-wider text-[#F4B400]">
        Division 4.5 · CraftHub Community
      </span>
      <h1 className="mt-1 text-3xl font-extrabold text-[#061A40] dark:text-white">
        Global Creator Community
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
        Showcases, learning Q&A, challenges, events, and moderated discussions with explicit <span className="font-bold">Sponsored</span> ad labeling and minor-safety controls.
      </p>

      <form
        onSubmit={handlePost}
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none sm:col-span-2 dark:border-slate-700 dark:bg-slate-900"
          />
          <select
            value={postType}
            onChange={(e) => setPostType(e.target.value as typeof postType)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="showcase">Work Showcase</option>
            <option value="educational">Educational Tip</option>
            <option value="question">Question & Answer</option>
            <option value="event">Event / Challenge</option>
          </select>
        </div>
        <textarea
          rows={3}
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share your craft, ask a question, or post an announcement..."
          className="mt-3 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none dark:border-slate-700 dark:bg-slate-900"
        />
        <div className="mt-3 flex justify-end">
          <button type="submit" className="rounded-xl bg-[#0B4FD6] px-5 py-2 text-xs font-bold text-white hover:bg-blue-700">
            Publish to Feed (Preview)
          </button>
        </div>
      </form>

      {reportNotice && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-900">
          {reportNotice}
        </div>
      )}

      <div className="mt-8 space-y-4">
        {posts.map((post) => (
          <article key={post.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-[#061A40] dark:text-white">{post.author}</span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {post.postType}
                </span>
                {post.isSponsored && (
                  <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                    <Megaphone className="h-3 w-3" /> Sponsored
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-500">{post.createdAt}</span>
            </div>
            <h2 className="mt-3 text-lg font-bold text-[#061A40] dark:text-white">{post.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{post.body}</p>
            <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
              <button
                type="button"
                onClick={() => likePost(post.id)}
                className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-[#D91E2A] dark:text-slate-300"
              >
                <Heart className="h-4 w-4" /> {post.likes}
              </button>
              <button
                type="button"
                onClick={() => setReportNotice(`Report logged for "${post.title}" (queued for Moderator review once Supabase is connected).`)}
                className="inline-flex items-center gap-1 text-slate-400 hover:text-[#D91E2A]"
              >
                <Flag className="h-3.5 w-3.5" /> Report
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
