"use client";

import React from "react";
import { UserProfile } from "../types/media";
import { Search, LogIn, UserPlus, LogOut, User } from "lucide-react";

interface NavBarProps {
  user: UserProfile;
  onOpenAuth: (mode: "signin" | "signup") => void;
  onSignOut: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export default function NavBar({
  user,
  onOpenAuth,
  onSignOut,
  searchQuery,
  onSearchChange,
}: NavBarProps) {
  return (
    <nav className="wireframe-container px-6 py-4 flex flex-wrap items-center justify-between gap-4 mb-6 shadow-2xl">
      {/* Left: Diamond Logo & Product Name (Exact match to reference wireframe) */}
      <div className="flex items-center gap-4">
        <div className="relative group cursor-pointer">
          {/* Diamond Outline shape matching wireframe diamond logo */}
          <div className="w-11 h-11 border-2 border-indigo-400/80 rotate-45 flex items-center justify-center bg-indigo-950/40 rounded-sm shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all group-hover:border-indigo-300 group-hover:scale-105">
            <span className="-rotate-45 font-bold text-xs tracking-wider text-indigo-200">
              logo
            </span>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
            MediaHub
          </span>
          <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
            All-In-One Media Platform
          </span>
        </div>
      </div>

      {/* Middle: Search Field */}
      <div className="flex-1 max-w-md mx-4 relative hidden sm:block">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search videos, books, music, news..."
          className="w-full bg-slate-900/80 border border-slate-700/80 text-sm text-slate-100 placeholder-slate-400 pl-10 pr-4 py-2 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
        />
      </div>

      {/* Right: Auth Action Buttons (Matching wireframe Sign in / Sign up buttons) */}
      <div className="flex items-center gap-3">
        {user.isLoggedIn ? (
          <div className="flex items-center gap-3 bg-slate-800/80 border border-slate-700 px-3.5 py-1.5 rounded-xl">
            <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-medium text-slate-200 leading-tight">
                {user.name}
              </span>
              <span className="text-[10px] text-slate-400">{user.email}</span>
            </div>
            <button
              onClick={onSignOut}
              title="Sign Out"
              className="ml-2 text-slate-400 hover:text-rose-400 transition-colors p-1"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenAuth("signin")}
              className="px-4 py-2 border border-slate-400/50 hover:border-indigo-400 text-slate-200 hover:text-white rounded-xl text-sm font-semibold transition-all hover:bg-indigo-500/10 flex items-center gap-2"
            >
              <LogIn className="w-4 h-4 text-indigo-400" />
              Sign in
            </button>
            <button
              onClick={() => onOpenAuth("signup")}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)] flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Sign up
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
