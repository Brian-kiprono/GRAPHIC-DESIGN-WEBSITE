"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { siteConfig } from "@/config/site";
import { Mail } from "lucide-react";

export default function Contact() {
  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-32"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.01, borderColor: "rgba(59, 130, 246, 0.5)" }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
        >
          <motion.h2
            whileHover={{ scale: 1.02 }}
            className="text-4xl sm:text-5xl font-black mb-8 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Let&apos;s Work Together
          </motion.h2>

          <p className="text-slate-300 mb-8 text-lg">
            Open to opportunities where creativity,
            technology, and design intersect.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={copyEmail}
            className="mb-4 flex items-center gap-3 text-blue-400 hover:text-blue-300 transition-colors text-lg"
          >
            <Mail size={24} />
            {siteConfig.email}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open(`tel:${siteConfig.phone}`)}
            className="mb-6 flex items-center gap-3 text-blue-400 hover:text-blue-300 transition-colors text-lg"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
            </svg>
            {siteConfig.phone}
          </motion.button>

          <div className="flex flex-wrap gap-3 mb-8">

            {profile.availability.map((item) => (
              <motion.span
                key={item}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-full bg-green-500/20 text-green-300 border border-green-500/30 hover:border-green-500/60 transition-all duration-300 cursor-default"
              >
                {item}
              </motion.span>
            ))}

          </div>

          <div className="flex gap-4 pt-4 border-t border-white/10">
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300"
            >
              <svg className="w-6 h-6 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-300"
            >
              <svg className="w-6 h-6 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}