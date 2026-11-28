"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MediaItem } from "../types/media";
import { Play, BookOpen, Music, Newspaper, Star, Bookmark, Eye, Clock } from "lucide-react";

interface MediaCardProps {
  item: MediaItem;
  wireframeLabel?: string;
  onSelectMedia: (item: MediaItem) => void;
}

export default function MediaCard({ item, wireframeLabel, onSelectMedia }: MediaCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "videos":
        return <Play className="w-3.5 h-3.5" />;
      case "books":
        return <BookOpen className="w-3.5 h-3.5" />;
      case "music":
        return <Music className="w-3.5 h-3.5" />;
      case "news":
        return <Newspaper className="w-3.5 h-3.5" />;
      default:
        return <Play className="w-3.5 h-3.5" />;
    }
  };

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case "videos":
        return "bg-rose-500/20 text-rose-300 border-rose-500/40";
      case "books":
        return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
      case "music":
        return "bg-violet-500/20 text-violet-300 border-violet-500/40";
      case "news":
        return "bg-amber-500/20 text-amber-300 border-amber-500/40";
      default:
        return "bg-indigo-500/20 text-indigo-300 border-indigo-500/40";
    }
  };

  return (
    <div className="flex flex-col gap-3 group">
      {/* Upper Thumbnail Container matching wireframe rounded card frame */}
      <div
        onClick={() => onSelectMedia(item)}
        className="wireframe-card aspect-video relative overflow-hidden cursor-pointer flex flex-col justify-between p-3"
      >
        {/* Background Image / Thumbnail */}
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500 ease-out"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-black/40" />

        {/* Top Header overlay */}
        <div className="relative z-10 flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide border backdrop-blur-md uppercase ${getCategoryBadgeColor(
              item.category
            )}`}
          >
            {getCategoryIcon(item.category)}
            {item.category}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsBookmarked(!isBookmarked);
            }}
            className={`p-1.5 rounded-lg border backdrop-blur-md transition-all ${
              isBookmarked
                ? "bg-amber-500/30 border-amber-400 text-amber-300"
                : "bg-slate-900/60 border-slate-700 text-slate-300 hover:text-white"
            }`}
            title="Bookmark"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-amber-300" : ""}`} />
          </button>
        </div>

        {/* Center Hover Action Icon */}
        <div className="relative z-10 self-center my-auto opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100">
          <div className="w-12 h-12 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.6)] backdrop-blur-sm">
            {item.category === "videos" && <Play className="w-5 h-5 fill-white ml-0.5" />}
            {item.category === "books" && <BookOpen className="w-5 h-5" />}
            {item.category === "music" && <Music className="w-5 h-5" />}
            {item.category === "news" && <Newspaper className="w-5 h-5" />}
          </div>
        </div>

        {/* Bottom Bar overlay */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-300 font-mono">
          <div className="flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded-md border border-white/10">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>{item.durationOrPages}</span>
          </div>
          <div className="flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded-md border border-white/10">
            <Eye className="w-3 h-3 text-slate-400" />
            <span>{item.viewsOrReads}</span>
          </div>
        </div>
      </div>

      {/* Label section below card (Matching "Video 1", "Video 2" wireframe labels) */}
      <div className="flex flex-col px-1 gap-1">
        <div className="flex items-center justify-between">
          <h3
            onClick={() => onSelectMedia(item)}
            className="font-bold text-slate-100 group-hover:text-indigo-400 text-sm tracking-tight transition-colors line-clamp-1 cursor-pointer"
          >
            {wireframeLabel ? wireframeLabel : item.title}
          </h3>
          <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{item.rating}</span>
          </div>
        </div>
        <p className="text-xs text-slate-400 line-clamp-1">{item.description}</p>
        <span className="text-[11px] text-slate-500 font-medium">By {item.author}</span>
      </div>
    </div>
  );
}
