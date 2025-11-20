'use client';

import React from 'react';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { useUser } from '@clerk/nextjs';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar, Users, DollarSign, Hotel, Map, PlusCircle, Trash2 } from 'lucide-react';
import { useMutation } from 'convex/react';
import { Id } from '@/convex/_generated/dataModel';

const MyTripsPage = () => {
    const { user } = useUser();
    const router = useRouter();
    const trips = useQuery(api.trips.getTripsByUser, user ? { userId: user.id } : "skip");
    const deleteTrip = useMutation(api.trips.deleteTrip);

    const handleDelete = async (tripId: Id<"Trips">) => {
        if (confirm('Are you sure you want to delete this trip?')) {
            await deleteTrip({ tripId });
        }
    };

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center space-y-4">
                    <h2 className="text-2xl font-bold">Please sign in to view your trips</h2>
                </div>
            </div>
        );
    }

    if (trips === undefined) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-center">
                    <div className="text-xl text-gray-600">Loading your trips...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-instrument-serif)] text-gray-900 mb-4">
                        My Travel Adventures
                    </h1>
                    <p className="text-lg text-gray-600">
                        Explore your past trips and plan new ones
                    </p>
                </div>

                {/* Empty State */}
                {trips.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="inline-block p-8 bg-white rounded-full shadow-lg mb-6">
                            <Map className="w-16 h-16 text-gray-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            No trips yet
                        </h2>
                        <p className="text-gray-600 mb-8">
                            Start planning your first adventure!
                        </p>
                        <Button 
                            size="lg"
                            onClick={() => router.push('/')}
                            className="gap-2"
                        >
                            <PlusCircle className="w-5 h-5" />
                            Plan Your First Trip
                        </Button>
                    </div>
                ) : (
                    <>
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <Card className="p-6 text-center">
                                <div className="text-4xl font-bold text-primary mb-2">
                                    {trips.length}
                                </div>
                                <div className="text-gray-600">Total Trips</div>
                            </Card>
                            <Card className="p-6 text-center">
                                <div className="text-4xl font-bold text-primary mb-2">
                                    {new Set(trips.map(t => t.destination)).size}
                                </div>
                                <div className="text-gray-600">Destinations</div>
                            </Card>
                            <Card className="p-6 text-center">
                                <div className="text-4xl font-bold text-primary mb-2">
                                    {trips.reduce((acc, trip) => acc + (trip.hotels?.length || 0), 0)}
                                </div>
                                <div className="text-gray-600">Hotels Explored</div>
                            </Card>
                        </div>

                        {/* Trips Grid */}
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-gray-900">All Trips</h2>
                                <Button 
                                    onClick={() => router.push('/')}
                                    className="gap-2"
                                >
                                    <PlusCircle className="w-4 h-4" />
                                    New Trip
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {trips.map((trip) => (
                                <Card 
                                    key={trip._id} 
                                    className="overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer"
                                    onClick={() => router.push(`/trip/${trip._id}`)}
                                >
                                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-600">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={`https://source.unsplash.com/800x600/?${trip.destination},travel`}
                                            alt={trip.destination}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 opacity-80"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <h3 className="text-white font-bold text-2xl mb-1">
                                                {trip.destination}
                                            </h3>
                                            <p className="text-white/80 text-sm">
                                                {formatDate(trip.createdAt)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="p-5 space-y-4">
                                        <div className="grid grid-cols-2 gap-3 text-sm">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <MapPin className="w-4 h-4 text-primary" />
                                                <span className="truncate">From {trip.origin}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Calendar className="w-4 h-4 text-primary" />
                                                <span>{trip.duration}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Users className="w-4 h-4 text-primary" />
                                                <span>{trip.groupSize}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <DollarSign className="w-4 h-4 text-primary" />
                                                <span>{trip.budget}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-sm text-gray-600 pt-3 border-t">
                                            <Hotel className="w-4 h-4 text-primary" />
                                            <span>{trip.hotels?.length || 0} Hotels</span>
                                            <span className="mx-2">•</span>
                                            <Map className="w-4 h-4 text-primary" />
                                            <span>{trip.itinerary?.length || 0} Days Planned</span>
                                        </div>

                                        <div className="flex gap-2 pt-2">
                                            <Button 
                                                className="flex-1"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    router.push(`/trip/${trip._id}`);
                                                }}
                                            >
                                                View Details
                                            </Button>
                                            <Button 
                                                variant="outline"
                                                size="icon"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDelete(trip._id);
                                                }}
                                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default MyTripsPage;
