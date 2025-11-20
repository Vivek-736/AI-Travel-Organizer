'use client';

import ChatBox from '@/components/ChatBox'
import Globe3D from '@/components/Globe3D'
import React, { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { useUser } from '@clerk/nextjs'

const CreateTripPage = () => {
    const searchParams = useSearchParams()
    const router = useRouter()
    const { user } = useUser()
    const initialMessage = searchParams.get('message')
    const [isSaving, setIsSaving] = useState(false)
    
    const createTrip = useMutation(api.trips.createTrip)

    const handleTripComplete = async (tripPlan: any) => {
        console.log('Trip completed:', tripPlan)
        
        if (!user || !tripPlan) return
        
        try {
            setIsSaving(true)
            
            // Validate trip plan structure
            if (!tripPlan.destination && !tripPlan.hotels && !tripPlan.itinerary) {
                console.error('Invalid trip data structure')
                return
            }

            // Save to Convex
            const tripId = await createTrip({
                userId: user.id,
                userEmail: user.primaryEmailAddress?.emailAddress || '',
                destination: tripPlan.destination || 'Unknown',
                origin: tripPlan.origin || 'Unknown',
                duration: tripPlan.duration || '0 days',
                budget: tripPlan.budget || 'Medium',
                groupSize: tripPlan.group_size || 'Solo',
                hotels: tripPlan.hotels || [],
                itinerary: tripPlan.itinerary || [],
            })

            console.log('Trip saved with ID:', tripId)
            
            // Redirect to trip view page
            router.push(`/trip/${tripId}`)
            
        } catch (error) {
            console.error('Error saving trip:', error)
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className='relative h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100'>
            {/* Background Globe - Subtle */}
            <div className='absolute inset-0 opacity-10 pointer-events-none hidden lg:block'>
                <div className='absolute right-0 top-1/2 -translate-y-1/2 scale-150'>
                    <Globe3D />
                </div>
            </div>

            {/* Main Container */}
            <div className='relative z-10 h-full flex flex-col max-w-5xl mx-auto'>
                {/* Header */}
                <div className='px-6 py-4 border-b bg-white/80 backdrop-blur-sm'>
                    <div className='flex items-center justify-between'>
                        <div>
                            <h1 className='text-2xl font-bold font-[family-name:var(--font-instrument-serif)] text-gray-900'>
                                ✈️ Plan Your Trip
                            </h1>
                            <p className='text-sm text-gray-500 mt-1'>Let me help you create the perfect itinerary</p>
                        </div>
                        {isSaving && (
                            <div className='flex items-center gap-2 text-primary'>
                                <div className='animate-spin rounded-full h-4 w-4 border-2 border-primary border-t-transparent'></div>
                                <span className='text-sm font-medium'>Saving your trip...</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Chat Area */}
                <ChatBox 
                    initialMessage={initialMessage || undefined}
                    onTripComplete={handleTripComplete}
                />
            </div>
        </div>
    )
}

export default CreateTripPage
