export interface Movie {
    id: number;
    title: string;
    year: number;
    genre: string;
    rating: number;
    gradientFrom: string;
    gradientTo: string;
    isFavorite?: boolean;
}

export interface FeaturedMovie {
    title: string;
    category: string;
    year: number;
    rating: number;
    maxRating: number;
    duration: string;
    ageRating: string;
    description: string;
    heroGradient: string;
}

export type TabKey = "top-picks" | "fan-favorites" | "coming-soon" | "in-theaters";

export interface Tab {
    key: TabKey;
    label: string;
}
