import { searchSerper, extractPrice, extractRating } from '../services/serper';
import redis from '../cache/redis';

export interface DishResult {
    id: string;
    name: string;
    price: number;
    restaurant: string;
    rating: number;
    deliveryTime: string;
    platform: 'swiggy';
    link: string;
    image?: string;
}

export async function searchSwiggy(query: string, location = 'Bangalore'): Promise<DishResult[]> {
    const cacheKey = `swiggy:search:${location}:${query}`;

    // Try cache first
    try {
        const cached = await redis.get(cacheKey);
        if (cached) {
            console.log('Returning cached Swiggy results');
            return JSON.parse(cached);
        }
    } catch (e) {
        console.log('Cache miss or Redis unavailable');
    }

    console.log(`Searching Swiggy via Serper for: ${query} in ${location}`);

    try {
        // Enhanced search query with location emphasis
        // Format: "Biryani in Chas site:swiggy.com"
        const searchQuery = `${query} in ${location} site:swiggy.com`;
        console.log(`Swiggy Search Query: "${searchQuery}"`);

        const serperResults = await searchSerper(searchQuery, {
            gl: 'in', // India
            hl: 'en'
        });

        const results: DishResult[] = [];

        // Parse organic results
        for (const result of serperResults.organic.slice(0, 5)) {
            console.log(`[Swiggy] Title: "${result.title}"`);
            console.log(`[Swiggy] Snippet: "${result.snippet}"`);

            // Extract restaurant and dish from title
            // Common patterns:
            // 1. "Restaurant Name, Location - Swiggy"
            // 2. "Dish Name at Restaurant Name - Swiggy"
            // 3. "Dish Name | Restaurant Name - City | Swiggy"

            let dishName = query;
            let restaurantName = '';

            // Remove " - Swiggy", " | Swiggy", "Swiggy" from end
            let cleanTitle = result.title.replace(/[\s-|]*Swiggy[\s]*$/i, '').trim();

            // Pattern 1: "Restaurant Name, Location" or "Restaurant Name - Location"
            const restaurantPattern = /^([^,|-]+)[\s,|-]+(.+)$/;
            const match = cleanTitle.match(restaurantPattern);

            if (match) {
                const firstPart = match[1].trim();
                const secondPart = match[2].trim();

                // Check if first part contains dish name or is a restaurant
                if (firstPart.toLowerCase().includes(query.toLowerCase())) {
                    dishName = firstPart;
                    restaurantName = secondPart;
                } else {
                    // First part is likely restaurant name
                    restaurantName = firstPart;
                    dishName = query; // Use search query as dish name
                }
            } else {
                // Fallback: use whole cleaned title as restaurant
                restaurantName = cleanTitle;
            }

            // Final fallback
            if (!restaurantName || restaurantName.length < 3) {
                restaurantName = 'Restaurant in ' + location;
            }

            console.log(`[Swiggy] Parsed - Dish: "${dishName}", Restaurant: "${restaurantName}"`);

            // Extract price from snippet
            const price = extractPrice(result.snippet + ' ' + result.title);

            // Extract rating
            const rating = extractRating(result.snippet + ' ' + result.title);

            // Generate delivery time (mock for now)
            const deliveryTime = `${Math.floor(Math.random() * (45 - 25) + 25)} mins`;

            results.push({
                id: `swiggy_${result.position}`,
                name: dishName,
                price: price || Math.floor(Math.random() * (400 - 150) + 150),
                restaurant: restaurantName,
                rating: rating,
                deliveryTime: deliveryTime,
                platform: 'swiggy',
                link: result.link,
                image: undefined // Serper doesn't provide images, could be enhanced
            });
        }

        // Cache results
        try {
            await redis.set(cacheKey, JSON.stringify(results), 'EX', 300); // 5 mins TTL
        } catch (e) {
            console.log('Failed to cache results');
        }

        return results.length > 0 ? results : generateMockData(query);

    } catch (error) {
        console.error('Serper search failed for Swiggy:', error);
        return generateMockData(query);
    }
}

function generateMockData(query: string): DishResult[] {
    return [
        {
            id: 'mock_1',
            name: `${query} Special`,
            price: Math.floor(Math.random() * (400 - 150) + 150),
            restaurant: 'Meghana Foods',
            rating: 4.4,
            deliveryTime: '35 mins',
            platform: 'swiggy',
            link: 'https://www.swiggy.com',
        },
        {
            id: 'mock_2',
            name: `Hyderabadi ${query}`,
            price: Math.floor(Math.random() * (350 - 120) + 120),
            restaurant: 'Empire Restaurant',
            rating: 4.1,
            deliveryTime: '45 mins',
            platform: 'swiggy',
            link: 'https://www.swiggy.com',
        }
    ];
}
