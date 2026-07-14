"use client";

export default function LoadingCard() {
  return (
    <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-xl animate-pulse">

      <div className="h-8 w-52 rounded bg-slate-700 mb-8"></div>

      <div className="space-y-5">

        <div className="h-4 rounded bg-slate-700"></div>
        <div className="h-4 rounded bg-slate-700"></div>
        <div className="h-4 w-3/4 rounded bg-slate-700"></div>

        <div className="h-4 rounded bg-slate-700"></div>
        <div className="h-4 w-5/6 rounded bg-slate-700"></div>

        <div className="h-4 rounded bg-slate-700"></div>

      </div>

    </div>
  );
}