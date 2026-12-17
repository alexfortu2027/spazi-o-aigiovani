
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  Users,
  CalendarCheck,
  MapPin,
  MessageSquare,
  Files,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Atleti", href: "/atleti", icon: Users },
  { label: "Attività", href: "/attivita", icon: Activity },
  { label: "Presenze", href: "/presenze", icon: CalendarCheck },
  { label: "Luoghi", href: "/luoghi", icon: MapPin },
  { label: "Comunicazioni", href: "/comunicazioni", icon: MessageSquare },
  { label: "Documentazioni", href: "/documentazioni", icon: Files },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Image
          src="/images/Spazio%20ai%20giovani.jpeg"
          alt="Spazio ai giovani"
          width={48}
          height={48}
          className="sidebar-logo"
        />

        <div className="brand-copy">
          <strong>SPAZI "O" AI GIOVANI</strong>
        </div>
      </div>

      <div className="sidebar-section-label">
        MENU PRINCIPALE
      </div>

      <nav className="sidebar-nav" aria-label="Navigazione principale">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link${active ? " active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={19} strokeWidth={1.9} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <span className="status-dot" />
        <span>Spazio ai giovani</span>
        <span className="version">v1.0</span>
      </div>
    </aside>
  );
}
