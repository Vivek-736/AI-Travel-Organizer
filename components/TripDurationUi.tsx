'use client';

import React, { useState } from 'react'
import { Button } from './ui/button'
import { Plus, Minus } from 'lucide-react'

export const TripDurationOptions = [
    {
        id: 1,
        title: 'Short Trip',
        days: 3,
        desc: 'Perfect for a quick getaway'
    },
    {
        id: 2,
        title: 'Week Long',
        days: 7,
        desc: 'Ideal for exploring thoroughly'
    },
    {
        id: 3,
        title: 'Extended Stay',
        days: 14,
        desc: 'Deep dive into the destination'
    }
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TripDurationUi = ({ onSelectedOption }: any) => {
    const [customDays, setCustomDays] = useState<number>(5);

    const handleIncrement = () => {
        if (customDays < 30) {
            setCustomDays(prev => prev + 1);
        }
    }

    const handleDecrement = () => {
        if (customDays > 1) {
            setCustomDays(prev => prev - 1);
        }
    }

    const handleCustomSelection = () => {
        onSelectedOption(`${customDays} days`);
    }

    return (
        <div className='mt-1 space-y-3'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-2'>
                {TripDurationOptions.map((item) => (
                    <div 
                        key={item.id} 
                        className='p-3 border rounded-lg bg-white hover:border-primary cursor-pointer transition-all hover:shadow-sm'
                        onClick={() => onSelectedOption(`${item.days} days`)}
                    >
                        <h3 className='font-medium text-sm'>{item.title}</h3>
                        <p className='text-primary font-semibold'>{item.days} days</p>
                        <p className='text-xs text-gray-500'>{item.desc}</p>
                    </div>
                ))}
            </div>

            <div className='border rounded-lg p-4 bg-gray-50'>
                <h3 className='font-medium text-sm mb-3 text-center'>Or choose custom duration</h3>
                <div className='flex items-center justify-center space-x-4'>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={handleDecrement}
                        disabled={customDays <= 1}
                        className='h-8 w-8'
                    >
                        <Minus className='h-4 w-4' />
                    </Button>
                    
                    <div className='text-center min-w-[80px]'>
                        <div className='text-2xl font-bold text-primary'>{customDays}</div>
                        <div className='text-xs text-gray-500'>
                            {customDays === 1 ? 'day' : 'days'}
                        </div>
                    </div>
                    
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={handleIncrement}
                        disabled={customDays >= 30}
                        className='h-8 w-8'
                    >
                        <Plus className='h-4 w-4' />
                    </Button>
                </div>
                
                <Button 
                    onClick={handleCustomSelection}
                    className='w-full mt-3 text-sm'
                    size="sm"
                >
                    Select {customDays} {customDays === 1 ? 'day' : 'days'}
                </Button>
            </div>
        </div>
    )
}

export default TripDurationUi
