"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const menuItems = [
  { name: "home-outline", label: "Dashboard", href: "/" },
  { name: "people-outline", label: "Users", href: "/users" },
  { name: "shield-checkmark-outline", label: "Security", href: "/security" },
  { name: "analytics-outline", label: "Analytics", href: "/analytics" },
  { name: "cog-outline", label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const { data: session } = useSession();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("sidebar-collapsed");
    if (saved === "true") setIsCollapsed(true);
  }, []);

  const toggleSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    localStorage.setItem("sidebar-collapsed", String(newState));
  };

  if (!session || !mounted) return null;

  return (
    <aside
      className={`fixed left-0 top-16 z-40 h-[calc(100vh-64px)] border-r border-black/5 dark:border-white/10 bg-white/40 dark:bg-black/10 backdrop-blur-2xl transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-black/5 dark:border-white/10 bg-white dark:bg-[#1a1a1a] shadow-lg transition-transform hover:scale-110 active:scale-95"
      >
        {isCollapsed ? (
          <ChevronRight className="h-3 w-3 text-black/60 dark:text-white/60" />
        ) : (
          <ChevronLeft className="h-3 w-3 text-black/60 dark:text-white/60" />
        )}
      </button>

      <div className="flex h-full flex-col p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`group flex items-center gap-4 rounded-xl px-3 py-3 transition-all hover:bg-black/5 dark:hover:bg-white/5 ${
                  isCollapsed ? "justify-center" : ""
                }`}
              >
                <div className="flex h-6 w-6 items-center justify-center text-xl text-black/60 dark:text-white/60 transition-colors group-hover:text-blue-500">
                  {/* @ts-ignore */}
                  <ion-icon name={item.name}></ion-icon>
                </div>
                {!isCollapsed && (
                  <span className="text-sm font-medium text-black/70 dark:text-white/80 group-hover:text-black dark:group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                )}
                {isCollapsed && (
                  <div className="absolute left-full ml-6 rounded-lg bg-black/90 dark:bg-white px-2 py-1 text-xs text-white dark:text-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
                    {item.label}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bottom Profile Section (Mobile style) */}
        {!isCollapsed && (
          <div className="mt-auto rounded-2xl bg-black/[0.03] dark:bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5">
                <div className="h-full w-full rounded-full bg-black flex items-center justify-center text-[10px] font-bold text-white uppercase italic">
                  PRO
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-black/90 dark:text-white/90">Enterprise App</span>
                <span className="text-[10px] text-black/40 dark:text-white/40">v1.2.4</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
