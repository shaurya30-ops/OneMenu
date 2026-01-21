'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function MoodSlider() {
    const [value, setValue] = useState(50);

    const getLabel = (val: number) => {
        if (val < 25) return '🥗 Super Healthy';
        if (val < 50) return '🥪 Balanced';
        if (val < 75) return '🍕 Tasty Treat';
        return '🍔 Cheat Day';
    };

    const getGradient = (val: number) => {
        // Green to Red/Orange
        return {
            background: `linear-gradient(90deg, #10b981 0%, #f59e0b 50%, #ef4444 100%)`
        };
    };

    return (
        <div className="w-full max-w-md mx-auto mt-12 bg-white/50 dark:bg-black/50 backdrop-blur-md rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Current Mood</span>
                <motion.span
                    key={getLabel(value)}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-lg font-bold text-gray-800 dark:text-white"
                >
                    {getLabel(value)}
                </motion.span>
            </div>

            <div className="relative h-6 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 opacity-80"
                    style={{ width: `${value}%` }}
                />
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
                <span>Healthy</span>
                <span>Indulgent</span>
            </div>
        </div>
    );
}
