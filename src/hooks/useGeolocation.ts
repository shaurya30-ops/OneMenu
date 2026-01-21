import { useState, useEffect } from 'react';

interface LocationData {
    city: string;
    coordinates?: {
        latitude: number;
        longitude: number;
    };
    loading: boolean;
    error?: string;
}

/**
 * Hook to get user's location via browser geolocation
 * Reverse geocodes coordinates to get city name
 */
export function useGeolocation() {
    const [location, setLocation] = useState<LocationData>({
        city: 'Bangalore', // Default fallback
        loading: true
    });

    useEffect(() => {
        // Check if geolocation is supported
        if (!navigator.geolocation) {
            setLocation({
                city: 'Bangalore',
                loading: false,
                error: 'Geolocation not supported'
            });
            return;
        }

        // Request user's position
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                try {
                    // Reverse geocode using BigDataCloud (free, no API key needed)
                    const response = await fetch(
                        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
                    );

                    const data = await response.json();
                    const city = data.city || data.locality || data.principalSubdivision || 'Bangalore';

                    setLocation({
                        city,
                        coordinates: { latitude, longitude },
                        loading: false
                    });
                } catch (error) {
                    console.error('Reverse geocoding failed:', error);
                    setLocation({
                        city: 'Bangalore',
                        loading: false,
                        error: 'Failed to detect city'
                    });
                }
            },
            (error) => {
                console.error('Geolocation error:', error);
                setLocation({
                    city: 'Bangalore',
                    loading: false,
                    error: error.message
                });
            },
            {
                timeout: 10000,
                maximumAge: 5 * 60 * 1000 // Cache for 5 minutes
            }
        );
    }, []);

    return location;
}
