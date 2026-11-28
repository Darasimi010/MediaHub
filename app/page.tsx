"use client";

import React, { useState, useMemo } from "react";
import NavBar from "./components/NavBar";
import SideBar from "./components/SideBar";
import MediaGrid from "./components/MediaGrid";
import MediaPlayerModal from "./components/MediaPlayerModal";
import AuthModal from "./components/AuthModal";
import { MOCK_MEDIA_ITEMS } from "./data/mockMedia";
import { FilterState, MediaItem, MediaType, UserProfile } from "./types/media";

export default function Home() {
  // Filter State (Matching wireframe default: videos checked)
  const [filters, setFilters] = useState<FilterState>({
    categories: {
      videos: true,
      books: false,
      music: false,
      news: false,
    },
    searchQuery: "",
    sortBy: "popular",
    minRating: 0,
  });

  // Selected Media for Player/Reader Modal
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  // Auth Modal & User State
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  const [user, setUser] = useState<UserProfile>({
    name: "",
    email: "",
    isLoggedIn: false,
  });

  // Calculate counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<MediaType, number> = {
      videos: 0,
      books: 0,
      music: 0,
      news: 0,
    };
    MOCK_MEDIA_ITEMS.forEach((item) => {
      if (counts[item.category] !== undefined) {
        counts[item.category]++;
      }
    });
    return counts;
  }, []);

  // Filter & Sort Logic
  const filteredItems = useMemo(() => {
    return MOCK_MEDIA_ITEMS.filter((item) => {
      // Category filter check
      const isCategoryActive = filters.categories[item.category];
      if (!isCategoryActive) return false;

      // Search query check
      if (filters.searchQuery.trim() !== "") {
        const q = filters.searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesAuthor = item.author.toLowerCase().includes(q);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesAuthor && !matchesTags) return false;
      }

      // Rating filter check
      if (filters.minRating > 0 && item.rating < filters.minRating) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === "newest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (filters.sortBy === "rating") {
        return b.rating - a.rating;
      }
      // Default popular
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [filters]);

  // Handlers
  const handleToggleCategory = (cat: MediaType) => {
    setFilters((prev) => ({
      ...prev,
      categories: {
        ...prev.categories,
        [cat]: !prev.categories[cat],
      },
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      categories: {
        videos: true,
        books: true,
        music: true,
        news: true,
      },
      searchQuery: "",
      sortBy: "popular",
      minRating: 0,
    });
  };

  const handleOpenAuth = (mode: "signin" | "signup") => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleSignOut = () => {
    setUser({ name: "", email: "", isLoggedIn: false });
  };

  const activeCategories = (Object.keys(filters.categories) as MediaType[]).filter(
    (k) => filters.categories[k]
  );

  return (
    <div className="min-h-screen bg-[#0d0f12] text-slate-100 p-4 sm:p-6 md:p-8 flex flex-col font-sans">
      {/* Outer framing wrapper */}
      <div className="max-w-7xl w-full mx-auto flex flex-col flex-1">
        {/* Navigation Bar (Top Header in wireframe) */}
        <NavBar
          user={user}
          onOpenAuth={handleOpenAuth}
          onSignOut={handleSignOut}
          searchQuery={filters.searchQuery}
          onSearchChange={(q) => setFilters((prev) => ({ ...prev, searchQuery: q }))}
        />

        {/* Main Section (Wireframe Container containing Sidebar + Content Grid) */}
        <div className="flex flex-col md:flex-row gap-6 flex-1 items-start">
          {/* Left Sidebar (Videos, Books, Music, News checkboxes) */}
          <SideBar
            filters={filters}
            onToggleCategory={handleToggleCategory}
            onResetFilters={handleResetFilters}
            onSortChange={(sort) => setFilters((prev) => ({ ...prev, sortBy: sort }))}
            onRatingChange={(rating) => setFilters((prev) => ({ ...prev, minRating: rating }))}
            counts={categoryCounts}
          />

          {/* Right Main Grid Area (Video 1, Video 2, Video 3, etc.) */}
          <MediaGrid
            items={filteredItems}
            onSelectMedia={(item) => setSelectedMedia(item)}
            activeCategories={activeCategories}
          />
        </div>

        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border border-indigo-400 rotate-45 flex items-center justify-center text-[8px] text-indigo-300 font-bold">
              <span className="-rotate-45">MH</span>
            </div>
            <span className="font-semibold text-slate-400">MediaHub Platform</span>
          </div>
          <span>Built by <a href="https://github.com/Darasimi010" target="_blank" className="text-indigo-400 hover:text-indigo-300">Oluwadarasimi</a> • Frontend Client Application</span>
        </footer>
      </div>

      {/* Media Player / Reader Modal */}
      <MediaPlayerModal
        item={selectedMedia}
        onClose={() => setSelectedMedia(null)}
      />

      {/* Sign in / Sign up Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(loggedUser) => setUser(loggedUser)}
      />
    </div>
  );
}
