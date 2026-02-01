"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Listen for changes to the sidebar state in localStorage (triggered by Sidebar component)
    const checkState = () => {
      const saved = localStorage.getItem("sidebar-collapsed") === "true";
      setIsSidebarCollapsed(saved);
    };

    checkState();
    window.addEventListener("storage", checkState);
    
    // Also poll slightly because storage event only fires on other tabs
    const interval = setInterval(checkState, 100);
    
    return () => {
      window.removeEventListener("storage", checkState);
      clearInterval(interval);
    };
  }, []);

  if (!session) return <>{children}</>;

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <div className="flex flex-1 pt-16">
        <Sidebar />
        <main 
          className={`flex-1 transition-all duration-300 ease-in-out ${
            isSidebarCollapsed ? "pl-20" : "pl-64"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
