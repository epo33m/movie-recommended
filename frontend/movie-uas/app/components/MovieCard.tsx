"use client";

import { useState } from "react";
import type { Movie } from "@/types";

interface MovieCardProps {
    movie: Movie;
    index: number;
}

    export default function MovieCard({ movie, index }: MovieCardProps) {
    const [favorited, setFavorited] = useState(movie.isFavorite ?? false);

    return (
        <article
        className="movie-card rounded-xl overflow-hidden bg-[#1A1A1A] cursor-pointer flex-shrink-0 w-[160px] md:w-auto"
        style={{
            animationDelay: `${index * 80}ms`,
        }}
        >
        {/* Poster */}
        <div
            className="relative aspect-[2/3] w-full"
            style={{
            background: `linear-gradient(145deg, ${movie.gradientFrom} 0%, ${movie.gradientTo} 100%)`,
            }}
        >
            {/* Rating Badge */}
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-black/60 backdrop-blur-sm rounded-md px-1.5 py-0.5">
            <svg className="text-[#F5C518]" width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" />
            </svg>
            <span className="text-white text-[11px] font-semibold leading-none">
                {movie.rating > 0 ? movie.rating.toFixed(1) : "—"}
            </span>
            </div>

            {/* Play overlay on hover */}
            <div className="card-overlay absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="w-10 h-10 rounded-full bg-[#F5C518] flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#000">
                <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
            </div>
            </div>
        </div>

        {/* Info */}
        <div className="p-3">
            <h3 className="text-white text-sm font-semibold leading-tight mb-1.5 truncate">
            {movie.title}
            </h3>

            <div className="flex items-center justify-between mb-2.5">
            <span className="text-gray-500 text-xs">{movie.year}</span>
            <span className="text-[10px] font-medium text-gray-400 border border-gray-700 px-1.5 py-0.5 rounded-sm">
                {movie.genre}
            </span>
            </div>

            {/* Favorite */}
            <button
            onClick={(e) => {
                e.stopPropagation();
                setFavorited(!favorited);
            }}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-[#F5C518] transition-colors group"
            aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
            >
            <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill={favorited ? "#F5C518" : "none"}
                stroke={favorited ? "#F5C518" : "currentColor"}
                strokeWidth="2"
                className="transition-all group-hover:scale-110"
            >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span>{favorited ? "Favorited" : "Favorite"}</span>
            </button>
        </div>
        </article>
    );
}
