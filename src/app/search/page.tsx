'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import SplitCard from '@/components/SplitCard';
import { DishResult } from '@/lib/scrapers/swiggy';
import { ShoppingBag, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface DualPlatformResult {
    swiggy: DishResult;
    zomato: DishResult;
}

function SearchResultsContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q');
    const location = searchParams.get('loc') || 'Bangalore';

    const [results, setResults] = useState<DualPlatformResult[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!query) return;

        const fetchResults = async () => {
            try {
                setLoading(true);
                const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&loc=${encodeURIComponent(location)}`);
                const data = await res.json();

                if (data.data?.swiggy && data.data?.zomato) {
                    // Pair Swiggy and Zomato results by index
                    const paired: DualPlatformResult[] = [];
                    const maxLen = Math.min(data.data.swiggy.length, data.data.zomato.length);

                    for (let i = 0; i < maxLen; i++) {
                        paired.push({
                            swiggy: data.data.swiggy[i],
                            zomato: data.data.zomato[i]
                        });
                    }

                    setResults(paired);
                }
            } catch (err) {
                console.error('Failed to fetch', err);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [query, location]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black p-4 pb-20">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 p-4">
                <div className="max-w-3xl mx-auto flex justify-between items-center">
                    <Link href="/" className="font-bold text-lg text-onemenu">OneMenu</Link>
                    <div className="text-center">
                        <div className="text-sm font-medium">Searching for "{query}"</div>
                        <div className="text-xs text-gray-500">in {location}</div>
                    </div>
                    <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4" />
                    </div>
                </div>
            </header>

            <div className="max-w-3xl mx-auto pt-20">

                {loading ? (
                    <div className="space-y-4">
                        <div className="w-full h-40 bg-gray-200 dark:bg-zinc-900 rounded-3xl animate-pulse" />
                        <div className="w-full h-40 bg-gray-200 dark:bg-zinc-900 rounded-3xl animate-pulse" />
                        <div className="text-center text-gray-500 mt-8 flex items-center justify-center gap-2">
                            <Loader2 className="animate-spin" /> Fetching live prices from Swiggy & Zomato...
                        </div>
                    </div>
                ) : (
                    <>
                        {results.length === 0 ? (
                            <div className="text-center mt-20 text-gray-500">
                                No results found. Try "Biryani" or "Pizza".
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {results.map((pair, idx) => (
                                    <SplitCard key={idx} swiggyItem={pair.swiggy} zomatoItem={pair.zomato} />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SearchResultsContent />
        </Suspense>
    )
}
