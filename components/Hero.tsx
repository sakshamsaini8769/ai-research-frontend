"use client";

import { Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">

      <div className="text-center">

        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-600/20 px-5 py-2 mb-6">
          <Sparkles className="text-blue-400" size={18} />

          <span className="text-sm font-medium text-blue-300">
            AI Powered Research Assistant
          </span>
        </div>

        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
          Research

          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            {" "}Smarter
          </span>

          <br />

          Not Harder.
        </h1>



      </div>

    </section>
  );
}