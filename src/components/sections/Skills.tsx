"use client";

import { profile } from "@/data/content";
import { motion } from "framer-motion";

export default function Skills() {
  const sections = [
    {
      title: "Graphic Design",
      items: profile.skills.graphicDesign,
      gradient: "from-pink-500 to-rose-500",
    },
    {
      title: "UI / UX",
      items: profile.skills.uiux,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Technology",
      items: profile.skills.technology,
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Artificial Intelligence",
      items: profile.skills.ai,
      gradient: "from-purple-500 to-violet-500",
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 sm:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-black mb-12 sm:mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Skills & Competencies
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8">

          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                y: -8,
                scale: 1.02,
                borderColor: "rgba(59, 130, 246, 0.5)",
              }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <motion.h3
                whileHover={{ scale: 1.05 }}
                className={`text-xl sm:text-2xl font-bold mb-6 bg-gradient-to-r ${section.gradient} bg-clip-text text-transparent`}
              >
                {section.title}
              </motion.h3>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {section.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 hover:border-blue-500/60 transition-all duration-300 cursor-default text-sm sm:text-base"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}