"use client";

import { useEffect, useState } from "react";
import { getHistory, deleteHistory } from "@/lib/api";
import { Trash2, Clock } from "lucide-react";

interface HistoryItem {
  topic: string;
  report: string;
  date: string;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedReport, setSelectedReport] = useState("");

  async function loadHistory() {
    try {
      const data = await getHistory();
      setHistory(data.history || []);
    } catch {
      alert("Failed to load history.");
    }
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function handleDelete(index: number) {
    if (!confirm("Delete this report?")) return;

    await deleteHistory(index);
    loadHistory();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-6xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-10">
          Research History
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left */}
          <div className="space-y-4">

            {history.length === 0 && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
                No research history found.
              </div>
            )}

            {history.map((item, index) => (

              <div
                key={index}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6 cursor-pointer hover:border-blue-500 transition"
                onClick={() => setSelectedReport(item.report)}
              >

                <h2 className="font-bold text-xl">
                  {item.topic}
                </h2>

                <div className="flex items-center gap-2 text-slate-400 mt-2">

                  <Clock size={16} />

                  {item.date}

                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(index);
                  }}
                  className="mt-4 rounded-xl bg-red-600 px-4 py-2 hover:bg-red-700 flex items-center gap-2"
                >
                  <Trash2 size={16} />

                  Delete

                </button>

              </div>

            ))}

          </div>

          {/* Right */}

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

            <h2 className="text-2xl font-bold mb-6">
              Report Preview
            </h2>

            {selectedReport ? (

              <pre className="whitespace-pre-wrap text-slate-300 leading-8">
                {selectedReport}
              </pre>

            ) : (

              <p className="text-slate-400">
                Select any report from the left.
              </p>

            )}

          </div>

        </div>

      </div>

    </main>
  );
}