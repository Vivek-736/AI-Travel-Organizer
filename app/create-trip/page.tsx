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
        <div className='min-h-screen px-4 md:px-10 py-6'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[85vh]'>
                {/* Left Side - Chat */}
                <div className='flex flex-col'>
                    <ChatBox 
                        initialMessage={initialMessage || undefined}
                        onTripComplete={handleTripComplete}
                    />
                    {isSaving && (
                        <div className='mt-4 text-center'>
                            <p className='text-primary animate-pulse'>Saving your trip...</p>
                        </div>
                    )}
                </div>

                {/* Right Side - Globe */}
                <div className='hidden lg:flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8'>
                    <Globe3D />
                </div>
            </div>
        </div>
    )
}

export default CreateTripPage
