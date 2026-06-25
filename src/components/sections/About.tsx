"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.h2
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-black mb-10 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>

        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02, borderColor: "rgba(59, 130, 246, 0.5)" }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
        >

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed whitespace-pre-line">
            {profile.about}
          </p>

        </motion.div>

      </div>
    </section>
  );
}