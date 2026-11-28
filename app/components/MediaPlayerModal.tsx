"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MediaItem } from "../types/media";
import { X, Play, Pause, Volume2, BookOpen, Newspaper, Star, Share2, ThumbsUp } from "lucide-react";

interface MediaPlayerModalProps {
  item: MediaItem | null;
  onClose: () => void;
}

export default function MediaPlayerModal({ item, onClose }: MediaPlayerModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [likes, setLikes] = useState(1420);
  const [hasLiked, setHasLiked] = useState(false);

  if (!item) return null;

  const handleLike = () => {
    setHasLiked(!hasLiked);
    setLikes(hasLiked ? likes - 1 : likes + 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Box */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg text-xs font-bold uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
              {item.category}
            </span>
            <h3 className="font-bold text-slate-100 text-base line-clamp-1">
              {item.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Body depending on category */}
        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
          {/* VIDEO PLAYER MODE */}
          {item.category === "videos" && (
            <div className="flex flex-col gap-4">
              <div className="relative aspect-video bg-black rounded-xl overflow-hidden group shadow-2xl border border-slate-800">
                {isPlaying ? (
                  <video
                    src={item.contentUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 896px"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <button
                        onClick={() => setIsPlaying(true)}
                        className="w-16 h-16 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.8)] transition-all hover:scale-110"
                      >
                        <Play className="w-8 h-8 fill-white ml-1" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MUSIC PLAYER MODE */}
          {item.category === "music" && (
            <div className="flex flex-col md:flex-row items-center gap-8 p-6 bg-gradient-to-br from-indigo-950/40 to-slate-900 rounded-2xl border border-indigo-500/20">
              {/* Rotating Vinyl Graphic */}
              <div className="relative w-44 h-44 shrink-0">
                <div
                  className={`w-full h-full rounded-full border-4 border-slate-800 bg-slate-950 flex items-center justify-center shadow-2xl ${
                    isPlaying ? "animate-spin" : ""
                  }`}
                  style={{ animationDuration: "8s" }}
                >
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500"
                  />
                </div>
              </div>

              {/* Controls & Track Info */}
              <div className="flex-1 w-full flex flex-col gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-100">{item.title}</h2>
                  <p className="text-sm text-indigo-400 font-medium">{item.author}</p>
                </div>

                {/* Progress bar simulation */}
                <div className="flex flex-col gap-1.5">
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-1/3 rounded-full" />
                  </div>
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>1:12</span>
                    <span>{item.durationOrPages}</span>
                  </div>
                </div>

                {/* Audio buttons */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-lg"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                    {isPlaying ? "Pause Track" : "Play Track"}
                  </button>
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <Volume2 className="w-4 h-4" />
                    <span>Volume 80%</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BOOKS READER MODE */}
          {item.category === "books" && (
            <div className="flex flex-col gap-4 p-6 bg-slate-950/60 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold">
                  <BookOpen className="w-4 h-4" />
                  <span>Reader View • {item.durationOrPages}</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">Chapter 1 of 12</span>
              </div>
              <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed whitespace-pre-line font-serif">
                {item.summaryText}
              </div>
            </div>
          )}

          {/* NEWS READER MODE */}
          {item.category === "news" && (
            <div className="flex flex-col gap-4 p-6 bg-slate-950/60 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-amber-400 text-sm font-semibold">
                  <Newspaper className="w-4 h-4" />
                  <span>Press Release • Published {item.date}</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">{item.durationOrPages}</span>
              </div>
              <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                {item.summaryText}
              </div>
            </div>
          )}

          {/* Common Details & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800 text-sm">
            <div className="flex items-center gap-4">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all ${
                  hasLiked
                    ? "bg-indigo-600/30 border-indigo-500 text-indigo-300"
                    : "bg-slate-800/60 border-slate-700 text-slate-300 hover:text-white"
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{likes}</span>
              </button>

              <div className="flex items-center gap-1 text-amber-400 font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{item.rating} / 5.0</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => alert("Link copied to clipboard!")}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-medium text-xs transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
