"use client";

import { motion } from "framer-motion";

export default function WireframeShowcase() {
  return (
    <section className="py-20 sm:py-32">

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-black mb-8 sm:mb-12 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          From Paper to Product
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
          >
            <svg
              viewBox="0 0 500 600"
              className="w-full"
            >
              <motion.rect
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2 }}
                x="50"
                y="50"
                width="400"
                height="500"
                rx="20"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="2"
              />

              <motion.rect
                x="80"
                y="100"
                width="340"
                height="80"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
              />

              <motion.rect
                x="80"
                y="220"
                width="340"
                height="120"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
              />

              <motion.rect
                x="80"
                y="380"
                width="340"
                height="120"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
              />

              <text
                x="200"
                y="150"
                fill="white"
                className="text-lg font-semibold"
              >
                Hero
              </text>

              <text
                x="180"
                y="290"
                fill="white"
                className="text-lg font-semibold"
              >
                Content
              </text>

              <text
                x="180"
                y="450"
                fill="white"
                className="text-lg font-semibold"
              >
                Contact
              </text>

              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed">

              Every solution starts on paper.

              Before opening design software,
              I break complex ideas into
              understandable structures,
              sketch possible solutions,
              and refine them into intuitive
              user experiences.

            </p>
          </motion.div>

        </div>

      </div>

    </section>
  );
}