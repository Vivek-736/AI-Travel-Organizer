'use client';

import React, { useState } from 'react'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { ArrowDown, Globe2, Hotel, Landmark, Plane, Send } from 'lucide-react'
import HeroVideoDialog from './magicui/hero-video-dialog'
import { SignInButton, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation';

const Hero = () => {
    const { user } = useUser();
    const router = useRouter();
    const [userMessage, setUserMessage] = useState('');

    const onSend = () => {
        if (userMessage.trim()) {
            router.push(`/create-trip?message=${encodeURIComponent(userMessage.trim())}`);
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSend();
        }
    }

    const suggestions = [
        {
            title: "Create New Trip",
            icon: <Globe2 className='h-5 w-5 text-blue-400 hover:text-blue-200' />
        },
        {
            title: "Explore Destinations",
            icon: <Plane className='h-5 w-5 text-orange-400' />
        },
        {
            title: "Suggest an Itinerary",
            icon: <Landmark className='h-5 w-5 text-green-400' />
        },
        {
            title: "Book a Hotel",
            icon: <Hotel className='h-5 w-5 text-red-400' />
        }
    ]

    return (
        <div className='mt-24 w-full flex justify-center'>
            <div className='max-w-4xl w-full text-center space-y-6'>
                <h2 className='text-xl md:text-5xl font-bold font-[family-name:var(--font-instrument-serif)]'>
                    Hey! I am your <span className='text-primary'>Travel Organizer</span>
                </h2>

                <p className='text-lg px-2'>
                    Describe what you want and I will handle the rest: Hotels, Flights, Trip planner - all in seconds
                </p>

                <div className='px-2'>
                    <div className='border rounded-2xl shadow-blue-400 shadow-[0_0_15px] p-4 relative'>
                        <Textarea 
                            placeholder='Create a trip from Vizag to Hyderabad'
                            className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none'
                            value={userMessage}
                            onChange={(e) => setUserMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        {user ? (
                            <Button 
                                size={'icon'} 
                                className='absolute bottom-6 right-6 cursor-pointer hover:bg-blue-800' 
                                onClick={() => onSend()}
                                disabled={!userMessage.trim()}
                            >
                                <Send className='h-4 w-4' />
                            </Button>
                        ) : (
                            <SignInButton mode='modal'>
                                <Button size={'icon'} className='absolute bottom-6 right-6 cursor-pointer hover:bg-blue-800'>
                                    <Send className='h-4 w-4' />
                                </Button>
                            </SignInButton>
                        )}
                    </div>
                </div>

                <div className='md:flex hidden justify-around items-center'>
                    {suggestions.map((suggestion, index) => (
                        <div key={index} className='flex cursor-pointer items-center gap-2 border-2 rounded-full p-2.5 px-4 hover:bg-primary hover:text-white'>
                            {suggestion.icon}
                            <h2 className='text-sm md:text-base'>{suggestion.title}</h2>
                        </div>
                    ))}
                </div>

                <div className='flex flex-col items-center justify-center'>
                    <h2 className='my-7 mt-14 gap-2 flex justify-center'>
                        Not sure where to start? <strong>See how it works</strong><ArrowDown />
                    </h2>
                    <HeroVideoDialog
                        className="block dark:hidden md:px-0 px-2"
                        animationStyle="from-center"
                        videoSrc="https://www.example.com/dummy-video"
                        thumbnailSrc="/thumbnail.png"
                        thumbnailAlt="Dummy Video Thumbnail"
                    />
                </div>
            </div>
        </div>
    )
}

export default Hero
