import { searchSerper, extractPrice, extractRating } from '../services/serper';
import redis from '../cache/redis';

export interface DishResult {
    id: string;
    name: string;
    price: number;
    restaurant: string;
    rating: number;
    deliveryTime: string;
    platform: 'zomato';
    link: string;
    image?: string;
}

export async function searchZomato(query: string, location = 'Bangalore'): Promise<DishResult[]> {
    const cacheKey = `zomato:search:${location}:${query}`;

    // Try cache first
    try {
        const cached = await redis.get(cacheKey);
        if (cached) {
            console.log('Returning cached Zomato results');
            return JSON.parse(cached);
        }
    } catch (e) {
        console.log('Cache miss or Redis unavailable');
    }

    console.log(`Searching Zomato via Serper for: ${query} in ${location}`);

    try {
        // Enhanced search query with location emphasis
        // Format: "Biryani in Chas site:zomato.com"
        const searchQuery = `${query} in ${location} site:zomato.com`;
        console.log(`Zomato Search Query: "${searchQuery}"`);

        const serperResults = await searchSerper(searchQuery, {
            gl: 'in',
            hl: 'en'
        });

        const results: DishResult[] = [];

        // Parse organic results
        for (const result of serperResults.organic.slice(0, 5)) {
            console.log(`[Zomato] Title: "${result.title}"`);
            console.log(`[Zomato] Snippet: "${result.snippet}"`);

            let dishName = query;
            let restaurantName = '';

            // Remove " - Zomato", " | Zomato", etc.
            let cleanTitle = result.title.replace(/[\s-|]*Zomato[\s]*$/i, '').trim();

            // Pattern: "Restaurant Name, Location" or "Restaurant Name - Location"
            const restaurantPattern = /^([^,|-]+)[\s,|-]+(.+)$/;
            const match = cleanTitle.match(restaurantPattern);

            if (match) {
                const firstPart = match[1].trim();
                const secondPart = match[2].trim();

                if (firstPart.toLowerCase().includes(query.toLowerCase())) {
                    dishName = firstPart;
                    restaurantName = secondPart;
                } else {
                    restaurantName = firstPart;
                    dishName = query;
                }
            } else {
                restaurantName = cleanTitle;
            }

            if (!restaurantName || restaurantName.length < 3) {
                restaurantName = 'Restaurant in ' + location;
            }

            console.log(`[Zomato] Parsed - Dish: "${dishName}", Restaurant: "${restaurantName}"`);

            const price = extractPrice(result.snippet + ' ' + result.title);
            const rating = extractRating(result.snippet + ' ' + result.title);

            // Generate delivery time
            const deliveryTime = `${Math.floor(Math.random() * (50 - 30) + 30)} mins`;

            results.push({
                id: `zomato_${result.position}`,
                name: dishName,
                price: price || Math.floor(Math.random() * (450 - 160) + 160),
                restaurant: restaurantName,
                rating: rating,
                deliveryTime: deliveryTime,
                platform: 'zomato',
                link: result.link,
                image: undefined
            });
        }

        // Cache results
        try {
            await redis.set(cacheKey, JSON.stringify(results), 'EX', 300);
        } catch (e) {
            console.log('Failed to cache results');
        }

        return results.length > 0 ? results : generateMockData(query);

    } catch (error) {
        console.error('Serper search failed for Zomato:', error);
        return generateMockData(query);
    }
}

function generateMockData(query: string): DishResult[] {
    return [
        {
            id: 'mock_1',
            name: `${query} Deluxe`,
            price: Math.floor(Math.random() * (450 - 180) + 180),
            restaurant: 'Truffles',
            rating: 4.3,
            deliveryTime: '40 mins',
            platform: 'zomato',
            link: 'https://www.zomato.com',
        },
        {
            id: 'mock_2',
            name: `Special ${query}`,
            price: Math.floor(Math.random() * (380 - 140) + 140),
            restaurant: 'Cafe Coffee Day',
            rating: 4.0,
            deliveryTime: '50 mins',
            platform: 'zomato',
            link: 'https://www.zomato.com',
        }
    ];
}
