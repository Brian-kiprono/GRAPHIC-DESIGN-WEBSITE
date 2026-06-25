"use client";

import { motion } from "framer-motion";

export default function FloatingOrb() {
  return (
    <>
      <motion.div
        animate={{
          y: [-20, 20, -20],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
        }}
        className="
          fixed
          top-10
          left-10
          w-72
          h-72
          rounded-full
          bg-blue-500/10
          blur-3xl
          pointer-events-none
        "
      />

      <motion.div
        animate={{
          y: [20, -20, 20],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
        }}
        className="
          fixed
          bottom-10
          right-10
          w-96
          h-96
          rounded-full
          bg-cyan-400/10
          blur-3xl
          pointer-events-none
        "
      />
    </>
  );
}