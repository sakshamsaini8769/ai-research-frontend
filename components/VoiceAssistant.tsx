"use client";

import { useState } from "react";
import { askVoice } from "@/lib/api";
import { Send } from "lucide-react";
import toast from "react-hot-toast";

export default function VoiceAssistant() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    if (!prompt.trim()) {
      toast.error("Please enter your question.");
      return;
    }

    try {
      setLoading(true);

      const data = await askVoice(prompt);

      setResponse(data.response);

      toast.success("Response generated.");
    } catch {
      toast.error("AI Assistant failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">

      <h2 className="mb-2 text-3xl font-bold">
        AI Assistant
      </h2>

      <p className="mb-6 text-slate-400">
        Ask any question and get an AI-powered response.
      </p>

      <div className="flex flex-col gap-4 md:flex-row">

        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAsk();
            }
          }}
          placeholder="Ask anything..."
          className="flex-1 rounded-2xl border border-slate-700 bg-slate-800 px-5 py-4 outline-none focus:border-blue-500"
        />

        <button
          onClick={handleAsk}
          disabled={loading}
          className="rounded-2xl bg-blue-600 px-6 hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Thinking..." : <Send size={22} />}
        </button>

      </div>

      {response && (
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950 p-6">

          <h3 className="mb-4 text-lg font-bold">
            AI Response
          </h3>

          <p className="whitespace-pre-wrap leading-8 text-slate-300">
            {response}
          </p>

        </div>
      )}

    </div>
  );
}