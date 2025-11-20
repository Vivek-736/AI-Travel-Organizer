'use client';

import React from 'react';
import { Card } from './ui/card';
import { MapPin, Star, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

interface Place {
  name: string;
  type: 'hotel' | 'attraction' | 'restaurant';
  rating?: number;
  address?: string;
  description?: string;
  imageQuery?: string;
}

interface TripSuggestionsProps {
  destination?: string;
  suggestions?: Place[];
}

const TripSuggestions = ({ destination = 'your destination', suggestions = [] }: TripSuggestionsProps) => {
  // Default suggestions if none provided
  const defaultSuggestions: Place[] = [
    {
      name: 'Luxury Stay Hotel',
      type: 'hotel',
      rating: 4.5,
      address: 'Central District',
      description: 'Comfortable accommodations with modern amenities',
      imageQuery: `luxury hotel ${destination}`
    },
    {
      name: 'Historic Landmark',
      type: 'attraction',
      rating: 4.8,
      address: 'Old Town',
      description: 'Must-see historical monument',
      imageQuery: `historic landmark ${destination}`
    },
    {
      name: 'Local Cuisine Restaurant',
      type: 'restaurant',
      rating: 4.6,
      address: 'Downtown',
      description: 'Authentic local dining experience',
      imageQuery: `popular restaurant ${destination}`
    }
  ];

  const displaySuggestions = suggestions.length > 0 ? suggestions : defaultSuggestions;

  const getGoogleImageUrl = (query: string) => {
    // Using Unsplash for demo purposes - can be replaced with Google Custom Search API
    const encodedQuery = encodeURIComponent(query);
    return `https://source.unsplash.com/800x600/?${encodedQuery}`;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hotel':
        return '🏨';
      case 'attraction':
        return '🗺️';
      case 'restaurant':
        return '🍽️';
      default:
        return '📍';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hotel':
        return 'bg-blue-100 text-blue-800';
      case 'attraction':
        return 'bg-green-100 text-green-800';
      case 'restaurant':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const searchGoogle = (placeName: string) => {
    const query = encodeURIComponent(`${placeName} ${destination}`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  };

  return (
    <div className="w-full space-y-6 p-6 bg-gradient-to-br from-blue-50 to-white rounded-lg">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-instrument-serif)] text-gray-800">
          Recommended for {destination}
        </h2>
        <p className="text-gray-600">Curated suggestions for your perfect trip</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displaySuggestions.map((place, index) => (
          <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group">
            <div className="relative h-48 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getGoogleImageUrl(place.imageQuery || `${place.name} ${destination}`)}
                alt={place.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://via.placeholder.com/800x600/2563eb/ffffff?text=${encodeURIComponent(place.name)}`;
                }}
              />
              <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(place.type)}`}>
                {getTypeIcon(place.type)} {place.type.charAt(0).toUpperCase() + place.type.slice(1)}
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{place.name}</h3>
                {place.rating && (
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-700">{place.rating}</span>
                    <span className="text-xs text-gray-500">/5</span>
                  </div>
                )}
              </div>

              {place.address && (
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-1">{place.address}</span>
                </div>
              )}

              {place.description && (
                <p className="text-sm text-gray-600 line-clamp-2">{place.description}</p>
              )}

              <Button
                variant="outline"
                size="sm"
                className="w-full mt-2 group-hover:bg-primary group-hover:text-white transition-colors"
                onClick={() => searchGoogle(place.name)}
              >
                View on Google <ExternalLink className="w-3 h-3 ml-2" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="text-center pt-4">
        <p className="text-sm text-gray-500">
          💡 Click on any card to search for more details on Google
        </p>
      </div>
    </div>
  );
};

export default TripSuggestions;
