"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MediaItem } from "../types/media";
import MediaCard from "./MediaCard";
import { LayoutGrid, List, Layers, SearchX } from "lucide-react";

interface MediaGridProps {
  items: MediaItem[];
  onSelectMedia: (item: MediaItem) => void;
  activeCategories: string[];
}

export default function MediaGrid({ items, onSelectMedia, activeCategories }: MediaGridProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <main className="wireframe-container p-6 flex-1 flex flex-col gap-6 min-w-0">
      {/* Content Header & View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-lg text-slate-100 tracking-tight">
              Media Feed
            </h2>
            <p className="text-xs text-slate-400">
              Showing {items.length} items across active categories (
              {activeCategories.join(", ") || "none"})
            </p>
          </div>
        </div>

        {/* Grid / List View Toggle */}
        <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
              viewMode === "grid"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
              viewMode === "list"
                ? "bg-indigo-600 text-white shadow-md"
                : "text-slate-400 hover:text-slate-200"
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Media Cards Render */}
      {items.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, idx) => (
              <MediaCard
                key={item.id}
                item={item}
                wireframeLabel={
                  activeCategories.length === 1 && activeCategories[0] === "videos"
                    ? `Video ${idx + 1}`
                    : undefined
                }
                onSelectMedia={onSelectMedia}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => onSelectMedia(item)}
                className="wireframe-card p-4 flex items-center gap-4 cursor-pointer hover:border-indigo-500/60 transition-all"
              >
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  width={96}
                  height={64}
                  className="w-24 h-16 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {item.durationOrPages}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-100 text-sm truncate">
                    {activeCategories.length === 1 && activeCategories[0] === "videos"
                      ? `Video ${idx + 1}: ${item.title}`
                      : item.title}
                  </h4>
                  <p className="text-xs text-slate-400 truncate">{item.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xs font-bold text-amber-400">★ {item.rating}</div>
                  <div className="text-[11px] text-slate-500">{item.viewsOrReads}</div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-16 text-center gap-4 border border-dashed border-slate-800 rounded-2xl">
          <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-500">
            <SearchX className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-200">No media items found</h3>
            <p className="text-xs text-slate-400 max-w-sm mt-1">
              No content matches your selected category filters or search query. Try enabling more categories in the sidebar.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
