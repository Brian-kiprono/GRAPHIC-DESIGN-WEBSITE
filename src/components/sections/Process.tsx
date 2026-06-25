"use client";

import { motion } from "framer-motion";

const steps = [
  "Problem",
  "Research",
  "Ideas",
  "Sketching",
  "Wireframing",
  "Design",
  "Feedback",
  "Refinement",
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-20 sm:py-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-black mb-12 sm:mb-16 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
        >
          How I Solve Problems
        </motion.h2>

        <div className="flex flex-col items-center">

          {steps.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <motion.div
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 30px rgba(59, 130, 246, 0.3)",
                  borderColor: "rgba(59, 130, 246, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                className="w-48 sm:w-52 py-3 sm:py-4 rounded-2xl text-center bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 font-semibold text-lg sm:text-xl"
              >
                {step}
              </motion.div>

              {index !== steps.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: 40 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="h-10 w-[2px] bg-gradient-to-b from-blue-500 to-cyan-500"
                />
              )}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}