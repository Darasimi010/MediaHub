"use client";

import React from "react";
import { FilterState, MediaType } from "../types/media";
import { Video, BookOpen, Music, Newspaper, Sparkles, Filter, RotateCcw } from "lucide-react";

interface SideBarProps {
  filters: FilterState;
  onToggleCategory: (category: MediaType) => void;
  onResetFilters: () => void;
  onSortChange: (sort: "popular" | "newest" | "rating") => void;
  onRatingChange: (rating: number) => void;
  counts: Record<MediaType, number>;
}

export default function SideBar({
  filters,
  onToggleCategory,
  onResetFilters,
  onSortChange,
  onRatingChange,
  counts,
}: SideBarProps) {
  const categories: { id: MediaType; label: string; icon: React.ReactNode }[] = [
    { id: "videos", label: "videos", icon: <Video className="w-4 h-4" /> },
    { id: "books", label: "books", icon: <BookOpen className="w-4 h-4" /> },
    { id: "music", label: "music", icon: <Music className="w-4 h-4" /> },
    { id: "news", label: "news", icon: <Newspaper className="w-4 h-4" /> },
  ];

  return (
    <aside className="wireframe-container p-5 flex flex-col justify-between w-full md:w-64 shrink-0 gap-6">
      <div className="flex flex-col gap-6">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-sm tracking-wide uppercase">
            <Filter className="w-4 h-4 text-indigo-400" />
            <span>Categories</span>
          </div>
          <button
            onClick={onResetFilters}
            className="text-xs text-slate-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
            title="Reset Filters"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>

        {/* Checkbox Category List matching the reference wireframe format */}
        <div className="flex flex-col gap-3.5">
          {categories.map((cat) => {
            const isChecked = filters.categories[cat.id];
            return (
              <label
                key={cat.id}
                className={`flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer select-none ${
                  isChecked
                    ? "bg-indigo-950/30 border-indigo-500/50 text-slate-100"
                    : "bg-slate-900/30 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleCategory(cat.id)}
                    className="custom-checkbox"
                  />
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        isChecked ? "text-indigo-400" : "text-slate-500"
                      }
                    >
                      {cat.icon}
                    </span>
                    <span className="font-semibold text-sm capitalize">
                      {cat.label}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-400 border border-slate-700/50">
                  {counts[cat.id] || 0}
                </span>
              </label>
            );
          })}
        </div>

        {/* Sort & Rating Controls */}
        <div className="flex flex-col gap-4 pt-4 border-t border-slate-800">
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-2">
              Sort Content
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) =>
                onSortChange(e.target.value as "popular" | "newest" | "rating")
              }
              className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg p-2 focus:outline-none focus:border-indigo-500"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest First</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-400 block mb-2">
              Min Rating ({filters.minRating}+ Stars)
            </label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => onRatingChange(star === filters.minRating ? 0 : star)}
                  className={`w-7 h-7 rounded-lg text-xs font-semibold border transition-all ${
                    star <= filters.minRating
                      ? "bg-amber-500/20 border-amber-500/60 text-amber-300"
                      : "bg-slate-900/50 border-slate-800 text-slate-500 hover:text-slate-300"
                  }`}
                >
                  ★{star}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Promo Section matching Sidebar layout */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/80 to-purple-950/60 border border-indigo-500/30 text-center flex flex-col gap-2 mt-4 shadow-lg">
        <div className="flex items-center justify-center gap-1.5 text-indigo-300 font-bold text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Pro Membership</span>
        </div>
        <p className="text-xs text-slate-300">
          Upgrade to get an ad-free experience & 4K media access.
        </p>
        <button
          onClick={() => alert("Upgrade feature coming soon!")}
          className="mt-1 py-1.5 px-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white rounded-lg text-xs font-bold transition-all shadow-md"
        >
          Upgrade Now
        </button>
      </div>
    </aside>
  );
}
