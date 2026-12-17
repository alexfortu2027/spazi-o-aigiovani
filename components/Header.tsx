
"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/atleti": "Atleti",
  "/attivita": "Attività",
  "/presenze": "Presenze",
  "/luoghi": "Luoghi",
  "/comunicazioni": "Comunicazioni",
  "/documentazioni": "Documentazioni",
};

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu"
          type="button"
          aria-label="Menu"
        >
          <Menu size={21} />
        </button>

        <div>
          <div className="breadcrumb">
            SPAZIO AI GIOVANI <span>/</span>
            {titles[pathname] ?? "Dashboard"}
          </div>

          <h1>{titles[pathname] ?? "Dashboard"}</h1>
        </div>
      </div>

      <div className="topbar-right">
        <span className="topbar-indicator" />
        <span>Area gestionale</span>
      </div>
    </header>
  );
}
