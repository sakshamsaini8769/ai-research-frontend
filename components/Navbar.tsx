"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  Sparkles,
  History,
  Info,
  Home,
  Moon,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const links = [
    {
      name: "Home",
      href: "/",
      icon: Home,
    },
    {
      name: "History",
      href: "/history",
      icon: History,
    },
    {
      name: "About",
      href: "/about",
      icon: Info,
    },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <motion.div
            whileHover={{ rotate: 20 }}
            className="h-11 w-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center"
          >
            <Sparkles className="text-white" size={22} />
          </motion.div>

          <div>
            <h1 className="font-bold text-xl">
              AI Research
            </h1>

            <p className="text-xs text-slate-400">
              Assistant v2.0
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3">

          {links.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-4 py-2 flex items-center gap-2 transition

                ${
                  pathname === item.href
                    ? "bg-blue-600 text-white"
                    : "hover:bg-slate-800"
                }
                `}
              >
                <Icon size={18} />

                {item.name}
              </Link>
            );
          })}

          {mounted && (
            <motion.button
              whileHover={{
                rotate: 180,
                scale: 1.1,
              }}
              whileTap={{
                scale: 0.9,
              }}
              onClick={() =>
                setTheme(
                  theme === "dark"
                    ? "light"
                    : "dark"
                )
              }
              className="rounded-xl bg-slate-800 p-3"
            >
              {theme === "dark" ? (
                <Sun size={20} />
              ) : (
                <Moon size={20} />
              )}
            </motion.button>
          )}

        </div>

      </div>
    </motion.nav>
  );
}