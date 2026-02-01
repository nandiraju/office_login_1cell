"use client";

import { useSession, signIn } from "next-auth/react";
import { LogIn, User, Mail, ShieldCheck, Settings } from "lucide-react";
import Image from "next/image";

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-24 text-foreground transition-colors duration-300">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-4000"></div>

      <div className="z-10 w-full max-w-md">
        {!session ? (
          <div className="group relative overflow-hidden rounded-[2.5rem] border border-black/5 dark:border-white/10 bg-white/40 dark:bg-white/5 p-8 backdrop-blur-2xl transition-all hover:border-black/10 dark:hover:border-white/20 shadow-2xl shadow-black/5">
            <div className="mb-8 flex flex-col items-center text-center">
              <div className="mb-6 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-4 shadow-xl shadow-blue-500/20">
                <ShieldCheck className="h-10 w-10 text-white" />
              </div>
              <h1 className="mb-2 text-4xl font-bold tracking-tight text-black/90 dark:text-white/90">
                Welcome Back
              </h1>
              <p className="text-black/50 dark:text-white/70">Secure access to your dashboard</p>
            </div>

            <button
              onClick={() => signIn("azure-ad")}
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-black dark:bg-white px-8 py-4 font-semibold text-white dark:text-black transition-all hover:scale-[1.02] hover:bg-blue-600 dark:hover:bg-blue-50 active:scale-[0.98] shadow-xl shadow-blue-500/10"
            >
              <LogIn className="h-5 w-5" />
              Sign in with Microsoft
            </button>

            <div className="mt-8 text-center text-[10px] text-black/30 dark:text-white/50 uppercase tracking-[0.2em] font-bold">
              Enterprise Identity Platform
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-[2.5rem] border border-black/5 dark:border-white/10 bg-white/40 dark:bg-white/5 p-1 backdrop-blur-2xl transition-all shadow-2xl shadow-black/5">
            <div className="rounded-[2.4rem] bg-gradient-to-b from-black/[0.02] dark:from-white/[0.08] to-transparent p-8">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/10 dark:bg-blue-500/20 blur-xl"></div>
                  {session.user?.email ? (
                    <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-black/10 dark:border-white/20 p-1 bg-black/5 dark:bg-white/5">
                      <Image
                        src="/api/user/photo"
                        alt="Profile Picture"
                        width={96}
                        height={96}
                        className="rounded-full object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-black/10 dark:border-white/20 bg-black/5 dark:bg-white/10 text-black/60 dark:text-white/80">
                      <User className="h-12 w-12" />
                    </div>
                  )}
                </div>

                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-black/90 dark:text-white/90 tracking-tight">
                    Welcome, {session.user?.name?.split(" ")[0] || "User"}
                  </h2>
                  <div className="mt-2 flex items-center justify-center gap-2 text-black/50 dark:text-white/70 group">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{session.user?.email}</span>
                  </div>
                </div>

                <div className="grid w-full grid-cols-2 gap-4">
                  <div className="flex flex-col items-start gap-1 rounded-2xl border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.03] p-4 text-left transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.06]">
                    <ShieldCheck className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                    <span className="mt-2 text-sm font-semibold text-black/90 dark:text-white/90">Identity</span>
                    <span className="text-[10px] uppercase tracking-wider text-black/30 dark:text-white/50 font-bold">Verified</span>
                  </div>
                  <div className="flex flex-col items-start gap-1 rounded-2xl border border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.03] p-4 text-left transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.06]">
                    <Settings className="h-5 w-5 text-purple-500 dark:text-purple-400" />
                    <span className="mt-2 text-sm font-semibold text-black/90 dark:text-white/90">Settings</span>
                    <span className="text-[10px] uppercase tracking-wider text-black/30 dark:text-white/50 font-bold">Configure</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
