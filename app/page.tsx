"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { generateResearch } from "@/lib/api";

import Hero from "@/components/Hero";

import ReportCard from "@/components/ReportCard";
import ReportEditor from "@/components/ReportEditor";
import VoiceAssistant from "@/components/VoiceAssistant";
import LoadingCard from "@/components/LoadingCard";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState("");

  async function handleResearch() {
    if (!topic.trim()) {
      toast.error("Please enter a research topic.");
      return;
    }

    try {
      setLoading(true);

      const data = await generateResearch(topic);

      setReport(data.report);

      toast.success("Research generated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate research.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <Hero />

      

      <section className="mx-auto max-w-5xl px-6 pb-20">

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">

          <h2 className="mb-2 text-3xl font-bold">
            Generate Research
          </h2>

          <p className="mb-8 text-slate-400">
            Enter any topic and let AI generate a professional research report.
          </p>

          <div className="flex flex-col gap-4 md:flex-row">

            <input
              type="text"
              value={topic}
              placeholder="Example: Artificial Intelligence in Healthcare"
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleResearch();
                }
              }}
              className="flex-1 rounded-2xl border border-slate-700 bg-slate-800 px-5 py-4 outline-none focus:border-blue-500"
            />

            <button
              onClick={handleResearch}
              disabled={loading}
              className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 font-semibold transition hover:scale-105 disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate"}
            </button>

          </div>

        </div>

        {loading && <LoadingCard />}

        {!loading && report && (
          <>
            <ReportEditor
              report={report}
              onUpdate={setReport}
            />

            <ReportCard report={report} />

            <VoiceAssistant />
          </>
        )}

      </section>

    </main>
  );
}