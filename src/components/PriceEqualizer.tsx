'use client';

import { motion } from 'framer-motion';

interface PriceComponents {
    base: number;
    delivery: number;
    tax: number;
    discount: number;
    surge: number;
}

interface PriceEqualizerProps {
    platformA: { name: string; color: string; prices: PriceComponents };
    platformB: { name: string; color: string; prices: PriceComponents };
}

export default function PriceEqualizer({ platformA, platformB }: PriceEqualizerProps) {

    const calculateTotal = (p: PriceComponents) => p.base + p.delivery + p.tax + p.surge - p.discount;

    const totalA = calculateTotal(platformA.prices);
    const totalB = calculateTotal(platformB.prices);
    const maxTotal = Math.max(totalA, totalB);

    return (
        <div className="w-full bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-800">
            <h3 className="text-lg font-bold mb-6 text-gray-800 dark:text-gray-200">Price Equalizer</h3>

            <div className="space-y-6">
                {[platformA, platformB].map((platform, idx) => {
                    const total = calculateTotal(platform.prices);
                    const widthPercentage = (total / maxTotal) * 100;

                    return (
                        <div key={idx} className="relative">
                            <div className="flex justify-between text-sm font-medium mb-1">
                                <span className={idx === 0 ? 'text-zomato' : 'text-swiggy'}>{platform.name}</span>
                                <span className="font-bold">₹{total}</span>
                            </div>

                            <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden flex">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${widthPercentage}%` }}
                                    transition={{ duration: 1, ease: 'easeOut' }}
                                    className="h-full rounded-full relative"
                                    style={{ backgroundColor: platform.color }}
                                >
                                    {/* Pattern overlap for surge? */}
                                    {platform.prices.surge > 0 && (
                                        <div className="absolute inset-0 bg-[url('/stripes.png')] opacity-30 animate-pulse" />
                                    )}
                                </motion.div>
                            </div>

                            <div className="flex gap-2 text-[10px] items-center mt-1 text-gray-400">
                                <span>Food: ₹{platform.prices.base}</span>
                                <span>+ Del: ₹{platform.prices.delivery}</span>
                                {platform.prices.discount > 0 && <span className="text-green-500 font-bold">- Coupon: ₹{platform.prices.discount}</span>}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 text-center">
                <p className="text-sm text-gray-500">
                    Total Savings: <span className="text-green-600 font-bold text-lg">₹{Math.abs(totalA - totalB)}</span>
                </p>
            </div>
        </div>
    );
}
