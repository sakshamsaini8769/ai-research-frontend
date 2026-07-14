"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { editReport } from "@/lib/api";

interface Props {
  report: string;
  onUpdate: (updated: string) => void;
}

export default function ReportEditor({
  report,
  onUpdate,
}: Props) {
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEdit() {
    if (!instruction.trim()) {
      toast.error("Please enter an instruction.");
      return;
    }

    try {
      setLoading(true);

      const data = await editReport(
        report,
        instruction
      );

      onUpdate(data.report);

      setInstruction("");

      toast.success("Report updated successfully!");
    } catch (error) {
      console.error(error);

      toast.error("Failed to edit report.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8 mb-6 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      <h3 className="text-2xl font-bold mb-2">
        AI Report Editor
      </h3>

      <p className="mb-5 text-slate-400">
        Modify, summarize, translate or improve your report using AI.
      </p>

      <textarea
        rows={4}
        value={instruction}
        onChange={(e) => setInstruction(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.ctrlKey) {
            handleEdit();
          }
        }}
        placeholder="Example: Summarize this report in 5 bullet points..."
        className="w-full rounded-2xl border border-slate-700 bg-slate-800 p-4 outline-none transition focus:border-indigo-500"
      />

      <div className="mt-4 flex items-center justify-between">

        <p className="text-sm text-slate-500">
          Press <span className="font-semibold">Ctrl + Enter</span> to apply quickly.
        </p>

        <button
          onClick={handleEdit}
          disabled={loading}
          className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold transition hover:scale-105 hover:shadow-lg disabled:opacity-50"
        >
          {loading ? "Editing..." : "✨ Apply AI Edit"}
        </button>

      </div>

    </div>
  );
}