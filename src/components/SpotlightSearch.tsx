'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Loader2, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGeolocation } from '@/hooks/useGeolocation';

export default function SpotlightSearch() {
    const [query, setQuery] = useState('');
    const router = useRouter();
    const location = useGeolocation();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}&loc=${encodeURIComponent(location.city)}`);
        }
    };

    const quickSearch = (term: string) => {
        setQuery(term);
        router.push(`/search?q=${encodeURIComponent(term)}&loc=${encodeURIComponent(location.city)}`);
    };

    return (
        <div className="relative w-full max-w-2xl mx-auto z-50">
            {/* Location Badge */}
            <div className="absolute -top-8 left-0 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                {location.loading ? (
                    <>
                        <Loader2 className="w-3 h-3 animate-spin" />
                        <span>Detecting location...</span>
                    </>
                ) : (
                    <>
                        <MapPin className="w-3 h-3 text-onemenu" />
                        <span>Searching in <strong className="text-onemenu">{location.city}</strong></span>
                    </>
                )}
            </div>

            <motion.form
                onSubmit={handleSearch}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative group"
            >
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-gray-400 group-hover:text-onemenu transition-colors" />
                </div>
                <input
                    type="text"
                    className="w-full bg-white/80 dark:bg-black/80 backdrop-blur-xl border border-gray-200 dark:border-gray-800 rounded-full py-5 pl-14 pr-6 text-xl shadow-2xl focus:outline-none focus:ring-2 focus:ring-onemenu/50 transition-all placeholder-gray-500 text-gray-900 dark:text-white"
                    placeholder="What are you craving? (e.g. Biryani)"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                <div className="absolute inset-y-0 right-4 flex items-center">
                    <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 rounded-lg opacity-50">
                        Enter
                    </kbd>
                </div>
            </motion.form>

            {/* Quick Search Suggestions */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-4 flex flex-wrap gap-2 justify-center"
            >
                {['Biryani', 'Pizza', 'Burger', 'Pasta'].map((suggestion) => (
                    <button
                        key={suggestion}
                        type="button"
                        onClick={() => quickSearch(suggestion)}
                        className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-zinc-800 hover:bg-onemenu hover:text-white rounded-full transition-colors"
                    >
                        {suggestion}
                    </button>
                ))}
            </motion.div>

            {/* Live Deals Pill */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 flex justify-center"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-swiggy/10 to-zomato/10 backdrop-blur-md rounded-full border border-white/20">
                    <Zap className="h-4 w-4 text-orange-500 fill-orange-500 animate-pulse" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                        <span className="font-bold text-swiggy">Swiggy</span> is ₹40 cheaper for Biryani right now.
                    </span>
                </div>
            </motion.div>
        </div>
    );
}
