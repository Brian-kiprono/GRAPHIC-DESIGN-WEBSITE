"use client";

import useMousePosition from "@/hooks/useMousePosition";

export default function MouseGlow() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="
        fixed
        pointer-events-none
        z-0
        w-96
        h-96
        rounded-full
        bg-blue-500/10
        blur-3xl
      "
      style={{
        left: x - 180,
        top: y - 180,
      }}
    />
  );
}