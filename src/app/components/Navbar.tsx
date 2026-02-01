"use client";

import { useSession, signOut } from "next-auth/react";
import { LogOut, User, Settings, ShieldCheck, ChevronDown, Moon, Sun } from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "../theme-provider";

export default function Navbar() {
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!session) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 dark:border-white/10 bg-white/50 dark:bg-black/20 backdrop-blur-xl">
      <div className="flex h-16 w-full items-center justify-between px-6">
        {/* Logo / Home Link */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 p-1.5 shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-110">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-black/90 dark:text-white/90">Cell Login</span>
        </Link>

        {/* Right side: Theme Toggle & User Profile */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 text-black/60 dark:text-white/80 transition-all hover:bg-black/[0.08] dark:hover:bg-white/10 hover:text-black dark:hover:text-white active:scale-90"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          {/* User Profile & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-3 rounded-full border border-black/5 dark:border-white/10 bg-black/[0.03] dark:bg-white/5 p-1 pl-3 transition-all hover:bg-black/[0.08] dark:hover:bg-white/10 active:scale-95"
            >
              <span className="hidden text-sm font-medium text-black/70 dark:text-white/90 sm:block">
                {session.user?.name?.split(" ")[0]}
              </span>
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-black/10 dark:border-white/20 bg-black/5 dark:bg-white/10">
                <Image
                  src="/api/user/photo"
                  alt="Profile"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <ChevronDown className={`h-4 w-4 text-black/30 dark:text-white/60 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 origin-top-right overflow-hidden rounded-2xl border border-black/5 dark:border-white/10 bg-white/90 dark:bg-[#0a0a0a]/90 p-1 shadow-2xl backdrop-blur-2xl animate-in fade-in zoom-in duration-200">
                <div className="px-4 py-3 border-b border-black/5 dark:border-white/5">
                  <p className="text-sm font-semibold text-black/90 dark:text-white/90 truncate">{session.user?.name}</p>
                  <p className="text-xs text-black/40 dark:text-white/60 truncate">{session.user?.email}</p>
                </div>
                
                <div className="p-1">
                  <button
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-black/70 dark:text-white/90 transition-colors hover:bg-black/5 dark:hover:bg-white/5 hover:text-black dark:hover:text-white"
                  >
                    <User className="h-4 w-4" />
                    Profile
                  </button>
                  <button
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-black/70 dark:text-white/90 transition-colors hover:bg-black/5 dark:hover:bg-white/5 hover:text-black dark:hover:text-white"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                </div>

                <div className="p-1 border-t border-black/5 dark:border-white/5">
                  <button
                    onClick={() => signOut()}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-500/80 transition-colors hover:bg-red-500/10 hover:text-red-500"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
