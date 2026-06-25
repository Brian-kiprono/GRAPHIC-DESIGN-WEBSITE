"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigationLinks } from "@/config/navigation";

export default function MobileMenu() {
  const [open, setOpen] =
    useState(false);

  return (
    <div className="md:hidden">

      <button
        onClick={() =>
          setOpen(!open)
        }
      >
        {open ? (
          <X />
        ) : (
          <Menu />
        )}
      </button>

      {open && (
        <div
          className="
          absolute
          top-20
          right-0
          w-64
          rounded-2xl
          bg-[#121b2f]
          border
          border-white/10
          p-6
        "
        >
          <div className="flex flex-col gap-4">

            {navigationLinks.map(
              (link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() =>
                    setOpen(false)
                  }
                >
                  {link.label}
                </a>
              )
            )}

          </div>
        </div>
      )}
    </div>
  );
}