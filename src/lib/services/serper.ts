/**
 * Serper API Service
 * Provides Google Search results via API to bypass bot detection
 */

const SERPER_API_URL = 'https://google.serper.dev/search';

export interface SerperResult {
    title: string;
    link: string;
    snippet: string;
    position: number;
    date?: string;
    sitelinks?: Array<{
        title: string;
        link: string;
    }>;
}

export interface SerperResponse {
    searchParameters: {
        q: string;
        gl: string;
        hl: string;
    };
    organic: SerperResult[];
    answerBox?: any;
    peopleAlsoAsk?: any[];
    relatedSearches?: any[];
}

export async function searchSerper(query: string, options?: { gl?: string; hl?: string }): Promise<SerperResponse> {
    const apiKey = process.env.SERPER_API_KEY;

    if (!apiKey) {
        throw new Error('SERPER_API_KEY is not configured in environment variables');
    }

    const searchParams = {
        q: query,
        gl: options?.gl || 'in', // India
        hl: options?.hl || 'en', // English
        num: 10 // Number of results
    };

    try {
        const response = await fetch(SERPER_API_URL, {
            method: 'POST',
            headers: {
                'X-API-KEY': apiKey,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(searchParams)
        });

        if (!response.ok) {
            throw new Error(`Serper API error: ${response.status} ${response.statusText}`);
        }

        const data: SerperResponse = await response.json();
        return data;

    } catch (error) {
        console.error('Serper API request failed:', error);
        throw error;
    }
}

/**
 * Extract price from text using various patterns
 */
export function extractPrice(text: string): number {
    // Match patterns like: ₹299, Rs 299, Rs. 299, 299/-
    const patterns = [
        /₹\s*(\d+(?:,\d+)?)/,
        /Rs\.?\s*(\d+(?:,\d+)?)/i,
        /(\d+(?:,\d+)?)\s*\/-/,
        /INR\s*(\d+(?:,\d+)?)/i
    ];

    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            const priceStr = match[1].replace(/,/g, '');
            const price = parseInt(priceStr, 10);
            if (!isNaN(price) && price > 0 && price < 10000) {
                return price;
            }
        }
    }

    return 0;
}

/**
 * Extract rating from text
 */
export function extractRating(text: string): number {
    // Match patterns like: 4.5★, 4.5/5, 4.5 stars
    const patterns = [
        /(\d+\.?\d*)\s*[★⭐]/,
        /(\d+\.?\d*)\s*\/\s*5/,
        /(\d+\.?\d*)\s*stars?/i
    ];

    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match) {
            const rating = parseFloat(match[1]);
            if (!isNaN(rating) && rating >= 0 && rating <= 5) {
                return rating;
            }
        }
    }

    return 4.0; // Default
}
