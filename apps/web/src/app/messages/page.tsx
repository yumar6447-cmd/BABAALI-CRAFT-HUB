"use client";

import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import { BackButton } from "@/components/BackButton";

interface Msg {
  id: string;
  sender: string;
  text: string;
  time: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), sender: "You (Preview)", text: draft.trim(), time: new Date().toLocaleTimeString() },
    ]);
    setDraft("");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <BackButton fallbackHref="/" label="Back" />
      <h1 className="mt-4 flex items-center gap-2 text-2xl font-extrabold text-[#061A40] dark:text-white">
        <MessageSquare className="h-6 w-6 text-[#0B4FD6]" /> Messages
      </h1>
      <p className="mt-1 text-xs text-slate-500">
        Order inquiries, instructor feedback, and client messages (live Realtime sync via Supabase once signed in).
      </p>

      <div className="mt-6 flex min-h-[260px] flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0A1E46]">
        <div className="space-y-3">
          {messages.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-400">No messages in this session yet. Send a test message below.</p>
          ) : (
            messages.map((m) => (
              <div key={m.id} className="ml-auto max-w-sm rounded-xl bg-[#0B4FD6] px-4 py-2.5 text-xs text-white">
                <p className="font-bold opacity-80">{m.sender} · {m.time}</p>
                <p className="mt-1">{m.text}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSend} className="mt-6 flex gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message..."
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#0B4FD6] dark:border-slate-700 dark:bg-slate-900"
          />
          <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B4FD6] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700">
            <Send className="h-4 w-4" /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
