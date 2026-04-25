"use client";

import { featuredMovie } from "@/data/movies";

export default function Hero() {
    const movie = featuredMovie;

    return (
        <section className="relative min-h-screen flex items-end pb-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
            {/* Simulated movie poster background — replace src with a real image */}
            <div
            className="absolute inset-0"
            style={{
                background:
                "radial-gradient(ellipse at 70% 30%, #1a2744 0%, #0d1117 40%, #0F0F0F 100%)",
            }}
            />
            {/* Atmospheric overlay shapes */}
            <div
            className="absolute inset-0"
            style={{
                background:
                "linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(15,15,15,0.6) 50%, rgba(15,15,15,0.2) 100%)",
            }}
            />
            {/* Subtle star-like dots for sci-fi feel */}
            <div className="absolute inset-0 opacity-20"
            style={{
                backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "120px 120px",
            }}
            />
            {/* Bottom gradient fade */}
            <div
            className="absolute bottom-0 left-0 right-0 h-64"
            style={{
                background: "linear-gradient(to top, #0F0F0F 0%, transparent 100%)",
            }}
            />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 md:px-10 max-w-2xl animate-fade-in-up opacity-0-init">
            {/* Badge */}
            <div className="flex items-center gap-3 mb-3">
            <span className="bg-[#F5C518] text-black text-[10px] font-bold px-2 py-0.5 tracking-widest uppercase">
                Featured
            </span>
            <span className="text-gray-400 text-sm">
                {movie.category} &bull; {movie.year}
            </span>
            </div>

            {/* Title */}
            <h1
            className="text-6xl md:text-8xl font-black uppercase leading-none tracking-tight mb-4 text-white delay-100 animate-fade-in-up opacity-0-init"
            style={{ fontFamily: "var(--font-display, 'Bebas Neue', sans-serif)" }}
            >
            {movie.title}
            </h1>

            {/* Meta */}
            <div className="flex items-center gap-3 mb-4 delay-200 animate-fade-in-up opacity-0-init">
            <div className="flex items-center gap-1">
                <svg className="text-[#F5C518]" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" />
                </svg>
                <span className="text-white font-semibold text-sm">{movie.rating}</span>
                <span className="text-gray-500 text-sm">/10</span>
            </div>
            <div className="w-px h-3 bg-white/20" />
            <span className="text-gray-400 text-sm">{movie.duration}</span>
            <div className="border border-gray-600 text-gray-400 text-xs px-1.5 py-0.5 rounded-sm">
                {movie.ageRating}
            </div>
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md delay-300 animate-fade-in-up opacity-0-init">
            {movie.description}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-3 delay-400 animate-fade-in-up opacity-0-init">
            <button className="flex items-center gap-2 bg-[#F5C518] hover:bg-[#e6b800] text-black font-semibold text-sm px-5 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Watch Trailer
            </button>

            <button className="flex items-center gap-2 border border-white/30 hover:border-white/60 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all hover:bg-white/5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 5v14M5 12h14" />
                </svg>
                Watchlist
            </button>

            <button className="w-10 h-10 rounded-full border border-white/30 hover:border-white/60 flex items-center justify-center text-white transition-all hover:bg-white/5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
                </svg>
            </button>
            </div>
        </div>
        </section>
    );
}
