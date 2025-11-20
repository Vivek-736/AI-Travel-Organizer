'use client';

import React from 'react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Id } from '@/convex/_generated/dataModel';
import { Card } from '@/components/ui/card';
import { MapPin, Star, Clock, DollarSign, Users, Calendar, ArrowLeft, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';

interface TripPageProps {
    params: {
        tripId: string;
    };
}

const TripPage = ({ params }: TripPageProps) => {
    const router = useRouter();
    const trip = useQuery(api.trips.getTripById, { 
        tripId: params.tripId as Id<"Trips"> 
    });

    if (!trip) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-center">
                    <div className="text-xl text-gray-600">Loading your trip...</div>
                </div>
            </div>
        );
    }

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <Button 
                            variant="outline" 
                            onClick={() => router.push('/my-trips')}
                            className="gap-2"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Trips
                        </Button>
                        <Button 
                            onClick={() => router.push('/')}
                            className="gap-2"
                        >
                            <PlusCircle className="w-4 h-4" />
                            Plan Another Trip
                        </Button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-instrument-serif)] text-gray-900">
                        {trip.destination}
                    </h1>
                    <div className="flex flex-wrap justify-center gap-4 text-gray-600">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary" />
                            <span>From {trip.origin}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary" />
                            <span>{trip.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-primary" />
                            <span>{trip.groupSize}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <DollarSign className="w-5 h-5 text-primary" />
                            <span>{trip.budget} Budget</span>
                        </div>
                    </div>
                    <p className="text-sm text-gray-500">
                        Created on {formatDate(trip.createdAt)}
                    </p>
                </div>

                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-[family-name:var(--font-instrument-serif)] text-gray-900">
                        🏨 Recommended Hotels
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {trip.hotels.map((hotel, index) => {
                            const getHotelImage = () => {
                                // Use a curated collection of luxury hotel images from Unsplash
                                const hotelImageIds = [
                                    '1566073771259-6a8506099945', // luxury hotel lobby
                                    '1542314831-068cd1dbfeeb', // hotel exterior
                                    '1445019687559-f5097e7c6512', // boutique hotel
                                    '1571896349842-33c89424de2d', // modern hotel room
                                    '1520250497591-112f366ba588', // resort pool
                                    '1551882547-ff40c63fe5fa', // elegant hotel
                                ];
                                const imageId = hotelImageIds[index % hotelImageIds.length];
                                return `https://images.unsplash.com/photo-${imageId}?w=800&h=600&fit=crop&q=80`;
                            };
                            
                            return (
                            <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer">
                                <div className="relative h-56 overflow-hidden bg-gray-200">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={getHotelImage()}
                                        alt={hotel.hotel_name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        loading="lazy"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.onerror = null;
                                            target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(hotel.hotel_name)}&size=800&background=2563eb&color=fff&bold=true&format=svg`;
                                        }}
                                    />
                                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg">
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                            <span className="font-semibold text-sm">{hotel.rating}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-5 space-y-3">
                                    <h3 className="font-bold text-xl text-gray-900">{hotel.hotel_name}</h3>
                                    <div className="flex items-start gap-2 text-sm text-gray-600">
                                        <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                        <span className="line-clamp-2">{hotel.hotel_address}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 line-clamp-3">{hotel.description}</p>
                                    <div className="flex items-center justify-between pt-2 border-t">
                                        <div className="text-primary font-bold text-lg">
                                            {hotel.price_per_night}
                                        </div>
                                        <Button 
                                            size="sm"
                                            variant="outline"
                                            onClick={() => window.open(
                                                `https://www.google.com/maps/search/?api=1&query=${hotel.geo_coordinates.latitude},${hotel.geo_coordinates.longitude}`,
                                                '_blank'
                                            )}
                                        >
                                            View Map
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        )}
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-[family-name:var(--font-instrument-serif)] text-gray-900">
                        📅 Daily Itinerary
                    </h2>
                    <div className="space-y-6">
                        {trip.itinerary.map((dayPlan, dayIndex) => (
                            <Card key={dayIndex} className="p-6 space-y-6">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-2xl font-bold text-gray-900">
                                        Day {dayPlan.day}
                                    </h3>
                                    <Badge variant="outline" className="text-sm">
                                        <Clock className="w-3 h-3 mr-1" />
                                        {dayPlan.best_time_to_visit_day}
                                    </Badge>
                                </div>
                                <p className="text-gray-700 text-lg">{dayPlan.day_plan}</p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {dayPlan.activities.map((activity, actIndex) => {
                                        const getActivityImage = () => {
                                            // Use a diverse collection of travel and landmark images
                                            const activityImageIds = [
                                                '1469854523086-cc02fe5d8800', // landmark/monument
                                                '1476514525535-07fb3b4ae5f1', // beach
                                                '1464207687429-7505649dae38', // mountain/nature
                                                '1533929736458-ca588d08c8be', // architecture/building
                                                '1555400082-0441888e4e56', // museum/interior
                                                '1439066615627-3928e29b61c5', // park/garden
                                                '1495562569359-2c20e31de1b8', // temple/religious
                                                '1506905925346-21bda4d32df4', // cityscape
                                                '1528127269322-539801943592', // bridge
                                                '1499678329028-101435549a4e', // historic site
                                                '1507003211169-0a1dd7228f2d', // market/shopping
                                                '1414016642750-7fdd78dc33d9', // waterfall/nature
                                            ];
                                            const imageId = activityImageIds[actIndex % activityImageIds.length];
                                            return `https://images.unsplash.com/photo-${imageId}?w=400&h=300&fit=crop&q=80`;
                                        };
                                        
                                        return (
                                        <div 
                                            key={actIndex}
                                            className="border rounded-lg p-4 hover:shadow-lg transition-shadow bg-white"
                                        >
                                            <div className="flex gap-4">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={getActivityImage()}
                                                    alt={activity.place_name}
                                                    className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.onerror = null;
                                                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(activity.place_name)}&size=400&background=10b981&color=fff&bold=true&format=svg`;
                                                    }}
                                                />
                                                <div className="flex-1 space-y-2">
                                                    <h4 className="font-bold text-gray-900">{activity.place_name}</h4>
                                                    <p className="text-xs text-gray-600 line-clamp-2">
                                                        {activity.place_details}
                                                    </p>
                                                    <div className="flex flex-wrap gap-2 text-xs">
                                                        <Badge variant="secondary">
                                                            {activity.ticket_pricing}
                                                        </Badge>
                                                        <Badge variant="secondary">
                                                            <Clock className="w-3 h-3 mr-1" />
                                                            {activity.time_travel_each_location}
                                                        </Badge>
                                                    </div>
                                                    <Button
                                                        size="sm"
                                                        variant="link"
                                                        className="p-0 h-auto text-xs"
                                                        onClick={() => window.open(
                                                            `https://www.google.com/maps/search/?api=1&query=${activity.geo_coordinates.latitude},${activity.geo_coordinates.longitude}`,
                                                            '_blank'
                                                        )}
                                                    >
                                                        <MapPin className="w-3 h-3 mr-1" />
                                                        View Location
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Footer CTA */}
                <div className="text-center py-12">
                    <Button 
                        size="lg"
                        onClick={() => router.push('/')}
                        className="gap-2"
                    >
                        <PlusCircle className="w-5 h-5" />
                        Plan Your Next Adventure
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default TripPage;
