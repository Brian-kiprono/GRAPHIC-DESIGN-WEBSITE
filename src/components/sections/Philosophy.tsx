"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="py-20 sm:py-32"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-black mb-10 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Design Philosophy
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
        >
          <p className="text-xl sm:text-2xl text-slate-300 whitespace-pre-line leading-relaxed">
            {profile.philosophy}
          </p>
        </motion.div>

      </div>
    </section>
  );
}