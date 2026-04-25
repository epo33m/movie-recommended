"use client";

import { useState } from "react";
import { tabs, moviesByTab } from "@/data/movies";
import type { TabKey } from "@/types";
import MovieCard from "./MovieCard";

export default function WhatToWatch() {
    const [activeTab, setActiveTab] = useState<TabKey>("top-picks");

    const movies = moviesByTab[activeTab] ?? [];

    return (
        <section className="px-6 md:px-10 py-12 bg-[#0F0F0F]">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
            <h2 className="flex items-center gap-3 text-white text-xl font-bold uppercase tracking-wider">
            <span className="block w-1 h-6 bg-[#F5C518] rounded-full" />
            What to Watch
            </h2>
            <a
            href="#"
            className="text-[#F5C518] text-sm font-medium hover:underline flex items-center gap-1"
            >
            Browse All
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            </a>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 flex-wrap">
            {tabs.map((tab) => (
            <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.key ? "tab-active" : "tab-inactive"
                }`}
            >
                {tab.label}
            </button>
            ))}
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {movies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
        </div>
        </section>
    );
}
