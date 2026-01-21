'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Trophy, Clock } from 'lucide-react';
import clsx from 'clsx';
import { DishResult } from '@/lib/scrapers/swiggy';

interface SplitCardProps {
    swiggyItem: DishResult;
    zomatoItem: DishResult;
}

export default function SplitCard({ swiggyItem, zomatoItem }: SplitCardProps) {
    const [expanded, setExpanded] = useState(false);

    const swiggyPrice = swiggyItem.price;
    const zomatoPrice = zomatoItem.price;
    const winner = swiggyPrice < zomatoPrice ? 'swiggy' : 'zomato';
    const savings = Math.abs(zomatoPrice - swiggyPrice);

    // Choose the item with the better (lower) price for display
    const bestItem = winner === 'swiggy' ? swiggyItem : zomatoItem;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-3xl mx-auto mb-6 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
        >
            {/* Universal Header */}
            <div className="bg-white dark:bg-zinc-900 p-4 flex justify-between items-center border-b border-gray-100 dark:border-gray-800">
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{bestItem.name}</h3>
                    <p className="text-sm text-gray-500">{bestItem.restaurant} • {bestItem.rating} ⭐</p>
                </div>
                <div className="text-right">
                    <span className="text-xs text-green-500 font-bold tracking-wider uppercase">Best Deal</span>
                    <div className="text-2xl font-black text-gray-900 dark:text-white">₹{Math.min(swiggyPrice, zomatoPrice)}</div>
                </div>
            </div>

            {/* The Gladiator Arena (Split View) */}
            <div className="flex h-32 relative">

                {/* Zomato Side (Left) */}
                <div className={clsx(
                    "flex-1 p-4 relative border-r border-dashed border-gray-300 dark:border-gray-700 flex flex-col justify-center items-center transition-all",
                    winner === 'zomato' ? "bg-zomato/10" : "bg-gradient-to-br from-white to-gray-50 dark:from-zinc-900 dark:to-zinc-950 opacity-70 grayscale-[0.5]"
                )}>
                    {winner === 'zomato' && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 z-10">
                            <Trophy className="w-3 h-3" /> Winner
                        </div>
                    )}
                    <div className="absolute top-2 left-2 text-xs font-bold text-zomato uppercase tracking-wider">Zomato</div>
                    <div className={clsx(
                        "text-2xl font-bold",
                        winner === 'zomato' ? "text-zomato" : "text-gray-400 line-through"
                    )}>₹{zomatoPrice}</div>
                    <div className="flex items-center text-xs text-gray-500 mt-1 gap-1">
                        <Clock className="w-3 h-3" /> {zomatoItem.deliveryTime}
                    </div>
                    {winner === 'zomato' && savings > 0 && (
                        <div className="mt-2 text-xs font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                            Save ₹{savings}
                        </div>
                    )}
                </div>

                {/* Swiggy Side (Right) */}
                <div className={clsx(
                    "flex-1 p-4 relative flex flex-col justify-center items-center transition-all",
                    winner === 'swiggy' ? "bg-swiggy/10" : "bg-gradient-to-br from-white to-gray-50 dark:from-zinc-900 dark:to-zinc-950 opacity-70 grayscale-[0.5]"
                )}>
                    {winner === 'swiggy' && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 z-10">
                            <Trophy className="w-3 h-3" /> Winner
                        </div>
                    )}
                    <div className="absolute top-2 right-2 text-xs font-bold text-swiggy uppercase tracking-wider">Swiggy</div>
                    <div className={clsx(
                        "text-3xl font-bold",
                        winner === 'swiggy' ? "text-swiggy" : "text-gray-400 line-through"
                    )}>₹{swiggyPrice}</div>
                    <div className="flex items-center text-xs text-swiggy/80 mt-1 gap-1">
                        <Clock className="w-3 h-3" /> {swiggyItem.deliveryTime}
                    </div>
                    {winner === 'swiggy' && savings > 0 && (
                        <div className="mt-2 text-xs font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                            Save ₹{savings}
                        </div>
                    )}
                </div>

                <button
                    onClick={() => setExpanded(!expanded)}
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-white dark:bg-black rounded-full shadow border border-gray-200 flex items-center justify-center hover:scale-110 transition-transform"
                >
                    <ChevronDown className={clsx("w-4 h-4 transition-transform", expanded && "rotate-180")} />
                </button>

            </div>

            {/* Expanded Breakdown */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="bg-gray-50 dark:bg-zinc-900/50 overflow-hidden"
                    >
                        <div className="p-4 grid grid-cols-2 gap-8 text-sm max-w-lg mx-auto">
                            <div className="space-y-1">
                                <div className="font-bold text-gray-500 mb-2">ZOMATO</div>
                                <div className="flex justify-between"><span>Restaurant</span> <span className="font-medium">{zomatoItem.restaurant}</span></div>
                                <div className="flex justify-between"><span>Price</span> <span>₹{zomatoPrice}</span></div>
                                <div className="flex justify-between"><span>Time</span> <span>{zomatoItem.deliveryTime}</span></div>
                                <div className="flex justify-between font-bold border-t pt-1"><span>Rating</span> <span>{zomatoItem.rating} ⭐</span></div>
                            </div>
                            <div className="space-y-1">
                                <div className="font-bold text-gray-500 mb-2">SWIGGY</div>
                                <div className="flex justify-between"><span>Restaurant</span> <span className="font-medium">{swiggyItem.restaurant}</span></div>
                                <div className="flex justify-between"><span>Price</span> <span>₹{swiggyPrice}</span></div>
                                <div className="flex justify-between"><span>Time</span> <span>{swiggyItem.deliveryTime}</span></div>
                                <div className="flex justify-between font-bold border-t pt-1"><span>Rating</span> <span>{swiggyItem.rating} ⭐</span></div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
