export type MediaType = "videos" | "books" | "music" | "news";

export interface MediaItem {
  id: string;
  title: string;
  category: MediaType;
  description: string;
  thumbnail: string;
  author: string;
  date: string;
  durationOrPages?: string; // e.g. "14:20" for video, "320 pages" for book, "3:45" for music, "5 min read" for news
  viewsOrReads: string; // e.g. "124K views"
  rating: number; // 1 to 5
  tags: string[];
  featured?: boolean;
  contentUrl?: string; // For video player or audio or reader preview
  summaryText?: string; // For books/news content
}

export interface FilterState {
  categories: Record<MediaType, boolean>;
  searchQuery: string;
  sortBy: "popular" | "newest" | "rating";
  minRating: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  isLoggedIn: boolean;
}
