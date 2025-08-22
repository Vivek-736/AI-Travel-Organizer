'use client';

import React from 'react'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { Send } from 'lucide-react'

const ChatBox = () => {
    const onSend = () => {

    }

    return (
        <div className='flex flex-col h-[85vh]'>
            <section className='flex-1 overflow-y-auto p-4'>
                <div className='flex justify-end mt-2'>
                    <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
                        User Message
                    </div>
                </div>
                <div className='flex justify-start mt-2'>
                    <div className='max-w-lg bg-gray-200 text-black px-4 py-2 rounded-lg'>
                        AI Agent Message
                    </div>
                </div>
            </section>

            <section className='p-4'>
                <div className='border rounded-2xl shadow-blue-400 shadow-[0_0_15px] p-4 relative'>
                        <Textarea 
                            placeholder='Create a trip from Vizag to Hyderabad'
                            className='w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none'
                        />
                        <Button size={'icon'} className='absolute bottom-6 right-6 cursor-pointer hover:bg-blue-800' onClick={() => onSend()}>
                            <Send className='h-4 w-4' />
                        </Button>
                    </div>
            </section>
        </div>
    )
}

export default ChatBox
