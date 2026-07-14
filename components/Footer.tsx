export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-20">

      <div className="max-w-7xl mx-auto py-10 px-6 flex flex-col md:flex-row justify-between">

        <div>

          <h2 className="font-bold text-xl">
            AI Research Assistant
          </h2>

          <p className="text-slate-400 mt-2">
            Built with Next.js + FastAPI
          </p>

        </div>

        <div className="text-slate-400 mt-6 md:mt-0">

          © 2026

        </div>

      </div>

    </footer>
  );
}