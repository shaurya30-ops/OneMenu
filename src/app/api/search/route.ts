import { NextResponse } from 'next/server';
import { searchSwiggy } from '@/lib/scrapers/swiggy';
import { searchZomato } from '@/lib/scrapers/zomato';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const location = searchParams.get('loc') || 'Bangalore';

    if (!query) {
        return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
    }

    try {
        // Fetch from both platforms in parallel
        const [swiggyResults, zomatoResults] = await Promise.all([
            searchSwiggy(query, location),
            searchZomato(query, location)
        ]);

        return NextResponse.json({
            meta: {
                source: 'both',
                query,
                location,
                swiggyCount: swiggyResults.length,
                zomatoCount: zomatoResults.length
            },
            data: {
                swiggy: swiggyResults,
                zomato: zomatoResults
            }
        });
    } catch (error) {
        console.error('Search API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
