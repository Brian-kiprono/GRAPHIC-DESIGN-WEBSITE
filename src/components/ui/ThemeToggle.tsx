"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="p-2 rounded-xl bg-white/10 border border-white/10">
        <Moon size={20} className="text-slate-300" />
      </div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-xl bg-white/10 border border-white/10 hover:border-blue-500/50 transition-all duration-300"
    >
      {theme === "dark" ? (
        <Moon size={20} className="text-slate-300" />
      ) : (
        <Sun size={20} className="text-slate-300" />
      )}
    </motion.button>
  );
}