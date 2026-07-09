"use client";

import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, RotateCcw, Calendar, Tag } from "lucide-react";

export default function ProjectFilter({ 
  projects, 
  onFilterChange 
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState("newest"); // newest | oldest

  // Extract unique categories and tech tags dynamically from project list
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  
  // Extract all tags, count occurrences, and take the top ones for filtering
  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

  useEffect(() => {
    // Run filter calculations and trigger callback
    let filtered = [...projects];

    // Search query match
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Category match
    if (selectedCategory !== "All") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Selected tags match (project must match ALL selected tags)
    if (selectedTags.length > 0) {
      filtered = filtered.filter((p) =>
        selectedTags.every((tag) => p.tags.includes(tag))
      );
    }

    // Sort operations
    filtered.sort((a, b) => {
      // Parse dates (e.g. "May 2025" -> 2025-05, "Dec 2024" -> 2024-12)
      const parseDate = (dateStr) => {
        const parts = dateStr.split(" ");
        const year = parseInt(parts[1]);
        const months = {
          Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
          Jul: 6, Aug: 7, Sept: 8, Oct: 9, Nov: 10, Dec: 11
        };
        const month = months[parts[0]] || 0;
        return new Date(year, month);
      };

      const dateA = parseDate(a.date);
      const dateB = parseDate(b.date);

      return sortBy === "newest" ? dateB - dateA : dateA - dateB;
    });

    onFilterChange(filtered);
  }, [searchQuery, selectedCategory, selectedTags, sortBy, projects, onFilterChange]);

  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedTags([]);
    setSortBy("newest");
  };

  const isFiltered = searchQuery !== "" || selectedCategory !== "All" || selectedTags.length > 0 || sortBy !== "newest";

  return (
    <div className="space-y-6 bg-zinc-900/20 border border-zinc-800/80 rounded-xl p-5 md:p-6 backdrop-blur-sm">
      {/* Top Bar: Search and Sort */}
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        {/* Search Input */}
        <div className="relative flex-grow max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search projects, technologies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-accent-cyan/60 focus:ring-1 focus:ring-accent-cyan/30 transition-all font-mono"
          />
        </div>

        {/* Sort and Reset controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 font-mono text-xs">
            <Calendar size={14} className="text-zinc-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-zinc-300 focus:outline-none cursor-pointer"
            >
              <option value="newest" className="bg-zinc-950">Newest First</option>
              <option value="oldest" className="bg-zinc-950">Oldest First</option>
            </select>
          </div>

          {isFiltered && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-zinc-200 text-xs font-mono transition-all"
            >
              <RotateCcw size={12} />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="space-y-2">
        <label className="text-[10px] font-mono font-semibold tracking-wider text-zinc-500 uppercase flex items-center gap-1.5">
          <SlidersHorizontal size={10} />
          Filter by Category
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                selectedCategory === cat
                  ? "bg-accent-cyan/10 border-accent-cyan/40 text-accent-cyan"
                  : "bg-zinc-950/40 border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tech Stack Multi-select Tags */}
      <div className="space-y-2 pt-2 border-t border-zinc-800/50">
        <label className="text-[10px] font-mono font-semibold tracking-wider text-zinc-500 uppercase flex items-center gap-1.5">
          <Tag size={10} />
          Filter by Technologies (Multi-select)
        </label>
        <div className="flex flex-wrap gap-1.5">
          {allTags.map((tag) => {
            const isSelected = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-2.5 py-1 rounded text-2xs font-mono border transition-all ${
                  isSelected
                    ? "bg-accent-indigo/15 border-accent-indigo/40 text-accent-indigo"
                    : "bg-zinc-950/20 border-zinc-900 text-zinc-500 hover:text-zinc-300 hover:border-zinc-800"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
