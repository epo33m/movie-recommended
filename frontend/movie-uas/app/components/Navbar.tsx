"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-4 flex items-center justify-between border-b border-white/5 backdrop-blur-md bg-[#0F0F0F]/80">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="bg-[#F5C518] text-black text-xs font-bold px-1.5 py-0.5 rounded-sm tracking-wide">
            MDb
            </span>
            <span className="text-white text-sm font-semibold tracking-widest uppercase">
            Wakeup Film
            </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
            <Link
            href="#"
            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="8" height="8" rx="1" />
                <rect x="14" y="2" width="8" height="8" rx="1" />
                <rect x="2" y="14" width="8" height="8" rx="1" />
                <rect x="14" y="14" width="8" height="8" rx="1" />
            </svg>
            All Movies
            </Link>
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-6">
            <Link
            href="#"
            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            Wishlist
            </Link>

            <div className="w-px h-4 bg-white/20" />

            <Link
            href="#"
            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
            </svg>
            Login / Sign Up
            </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
            className="md:hidden text-gray-400 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
        >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
            ) : (
                <>
                <path d="M3 12h18" />
                <path d="M3 6h18" />
                <path d="M3 18h18" />
                </>
            )}
            </svg>
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
            <div className="absolute top-full left-0 right-0 bg-[#0F0F0F] border-b border-white/10 px-6 py-4 flex flex-col gap-4 md:hidden">
            <Link href="#" className="text-gray-400 hover:text-white text-sm">All Movies</Link>
            <Link href="#" className="text-gray-400 hover:text-white text-sm">Wishlist</Link>
            <Link href="#" className="text-gray-400 hover:text-white text-sm">Login / Sign Up</Link>
            </div>
        )}
        </nav>
    );
}
