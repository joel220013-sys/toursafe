import { useState, useEffect } from 'react';
import { Location } from './useLocation';

export interface Attraction {
  title: string;
  rating: number;
  image: string;
  category: string;
}

const mockAttractions: Record<string, Attraction[]> = {
  // Paris attractions
  'Paris': [
    { title: "Eiffel Tower Tour", rating: 4.8, image: "🗼", category: "Landmark" },
    { title: "Local French Cuisine", rating: 4.9, image: "🍷", category: "Food" },
    { title: "Seine River Cruise", rating: 4.7, image: "🚢", category: "Activity" },
    { title: "Louvre Museum", rating: 4.9, image: "🎨", category: "Culture" },
  ],
  // New York attractions
  'New York': [
    { title: "Statue of Liberty", rating: 4.6, image: "🗽", category: "Landmark" },
    { title: "Central Park", rating: 4.8, image: "🌳", category: "Park" },
    { title: "Times Square", rating: 4.5, image: "🎭", category: "Entertainment" },
    { title: "Broadway Show", rating: 4.7, image: "🎪", category: "Theater" },
  ],
  // London attractions
  'London': [
    { title: "Big Ben & Parliament", rating: 4.7, image: "🕰️", category: "Landmark" },
    { title: "British Museum", rating: 4.8, image: "🏛️", category: "Museum" },
    { title: "Thames River Cruise", rating: 4.6, image: "🚢", category: "Activity" },
    { title: "Traditional Pub", rating: 4.5, image: "🍺", category: "Food" },
  ],
  // Tokyo attractions
  'Tokyo': [
    { title: "Senso-ji Temple", rating: 4.7, image: "⛩️", category: "Temple" },
    { title: "Shibuya Crossing", rating: 4.8, image: "🚶‍♂️", category: "Landmark" },
    { title: "Sushi Experience", rating: 4.9, image: "🍱", category: "Food" },
    { title: "Tokyo Skytree", rating: 4.6, image: "🗼", category: "Landmark" },
  ],
  // Sydney attractions
  'Sydney': [
    { title: "Sydney Opera House", rating: 4.8, image: "🎭", category: "Landmark" },
    { title: "Sydney Harbour Bridge", rating: 4.7, image: "🌉", category: "Landmark" },
    { title: "Bondi Beach", rating: 4.6, image: "🏖️", category: "Beach" },
    { title: "Australian Cuisine", rating: 4.5, image: "🥙", category: "Food" },
  ],
  // Dubai attractions
  'Dubai': [
    { title: "Burj Khalifa", rating: 4.9, image: "🏗️", category: "Landmark" },
    { title: "Dubai Mall", rating: 4.7, image: "🛍️", category: "Shopping" },
    { title: "Desert Safari", rating: 4.8, image: "🐪", category: "Adventure" },
    { title: "Middle Eastern Cuisine", rating: 4.6, image: "🍲", category: "Food" },
  ],
  // Default generic attractions
  'default': [
    { title: "Local City Tour", rating: 4.5, image: "🏙️", category: "Tour" },
    { title: "Nearby Restaurant", rating: 4.3, image: "🍽️", category: "Food" },
    { title: "Scenic Park", rating: 4.4, image: "🌳", category: "Park" },
    { title: "Historical Site", rating: 4.6, image: "🏛️", category: "Culture" },
  ],
};

export function useNearbyAttractions(location: Location | null) {
  const [attractions, setAttractions] = useState<Attraction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!location) {
      setAttractions([]);
      return;
    }

    setLoading(true);

    // Simulate API call delay
    const timer = setTimeout(() => {
      const city = location.city || 'default';

      // Try to find attractions for the city, fallback to default
      let cityAttractions = mockAttractions[city];

      if (!cityAttractions) {
        // Try partial matching for cities like "New York City" -> "New York"
        const partialMatch = Object.keys(mockAttractions).find(key =>
          city.toLowerCase().includes(key.toLowerCase()) ||
          key.toLowerCase().includes(city.toLowerCase())
        );
        cityAttractions = partialMatch ? mockAttractions[partialMatch] : mockAttractions['default'];
      }

      // Add some randomization to make it feel more dynamic
      const shuffled = [...cityAttractions].sort(() => Math.random() - 0.5);
      setAttractions(shuffled.slice(0, 4)); // Show up to 4 attractions

      setLoading(false);
    }, 800 + Math.random() * 400); // Random delay between 800-1200ms

    return () => clearTimeout(timer);
  }, [location]);

  return { attractions, loading };
}