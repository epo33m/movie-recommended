import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/5 px-6 md:px-10 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Links */}
            <div className="flex items-center gap-8">
            <Link href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
                Privacy Policy
            </Link>
            <Link href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
                Terms of Service
            </Link>
            <Link href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
                Help Center
            </Link>
            </div>

            {/* Copyright */}
            <p className="text-gray-600 text-xs">
            &copy; 2026 MDb. A fictional movie database.
            </p>
        </div>
        </footer>
    );
}
