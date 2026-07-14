"use client";

import {
  Copy,
  FileDown,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import toast from "react-hot-toast";

import { downloadPDF } from "@/lib/pdf";

interface Props {
  report: string;
}

export default function ReportCard({ report }: Props) {

  function copyReport() {
    navigator.clipboard.writeText(report);

    toast.success("Report copied successfully!");
  }

  function downloadPdfReport() {
    downloadPDF("Research Report", report);

    toast.success("PDF downloaded!");
  }

  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl">

      <div className="flex flex-col gap-5 border-b border-slate-800 p-6 md:flex-row md:items-center md:justify-between">

        <div>

          <h2 className="text-3xl font-bold">
            Research Report
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            AI Generated Professional Report
          </p>

        </div>

        <div className="flex gap-3">

          {/* Copy */}

          <button
            onClick={copyReport}
            title="Copy Report"
            className="rounded-xl bg-slate-800 p-3 transition hover:scale-105 hover:bg-slate-700"
          >
            <Copy size={20} />
          </button>

          {/* PDF */}

          <button
            onClick={downloadPdfReport}
            title="Download PDF"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 transition hover:scale-105 hover:shadow-lg"
          >
            <FileDown size={20} />
          </button>

        </div>

      </div>

      <div className="prose prose-invert prose-headings:text-white prose-p:text-slate-300 prose-strong:text-white prose-code:text-cyan-300 prose-li:text-slate-300 max-w-none p-8">

        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {report}
        </ReactMarkdown>

      </div>

    </div>
  );
}