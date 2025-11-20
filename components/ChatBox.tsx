'use client';

import React, { useEffect, useState } from 'react'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { Loader, Send, AlertCircle } from 'lucide-react'
import axios from 'axios'
import GroupSizeUi from './GroupSizeUi';
import BudgetUi from './BudgetUi';
import TripDurationUi from './TripDurationUi';
import FinalUi from './FinalUi';

type Message = {
    role: string;
    content: string;
    ui?: string;
}

interface ChatBoxProps {
    initialMessage?: string;
    onTripComplete?: (tripData: any) => void;
}

const ChatBox = ({ initialMessage, onTripComplete }: ChatBoxProps) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isFinal, setIsFinal] = useState<boolean>(false);
    const [hasInitialized, setHasInitialized] = useState<boolean>(false);

    const onSend = async (customInput?: string) => {
        const inputToSend = customInput || userInput;
        if(!inputToSend?.trim()) return;
        
        setLoading(true);
        setError(null);
        setUserInput('');
        
        const newMsg: Message = {
            role: 'user',
            content: inputToSend
        }
        
        setMessages((prev: Message[]) => [...prev, newMsg]);

        try {
            const result = await axios.post('/api/aimodal', {
                message: [...messages, newMsg],
                isFinal: isFinal
            });

            if (result.data.error) {
                throw new Error(result.data.error);
            }

            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            !isFinal && setMessages((prev: Message[]) => [...prev, {
                role: 'assistant',
                content: result?.data?.resp,
                ui: result?.data?.ui
            }]);

            console.log('Response:', result.data);
            
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error('Chat error:', error);
            
            let errorMessage = "Something went wrong. Please try again.";
            
            if (error.response?.status === 503) {
                errorMessage = "The AI service is temporarily busy. Please try again in a moment.";
            } else if (error.response?.status === 429) {
                errorMessage = "Too many requests. Please wait a moment before trying again.";
            } else if (error.response?.data?.error) {
                errorMessage = error.response.data.error;
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            setError(errorMessage);

            setMessages((prev: Message[]) => [...prev, {
                role: 'assistant',
                content: `❌ ${errorMessage}`
            }]);

            if (!customInput) {
                setUserInput(inputToSend);
            }
        } finally {
            setLoading(false);
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSend();
        }
    }

    const handleUISelection = (selectedValue: string) => {
        onSend(selectedValue);
    }

    // Auto-send initial message
    useEffect(() => {
        if (initialMessage && !hasInitialized && messages.length === 0) {
            setHasInitialized(true);
            onSend(initialMessage);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialMessage, hasInitialized, messages.length]);

    const RenderGenerativeUI = (ui: string) => {
        switch(ui) {
            case 'budget':
                return <BudgetUi onSelectedOption={handleUISelection} />
            case 'groupSize':
                return <GroupSizeUi onSelectedOption={handleUISelection} />
            case 'TripDuration':
                return <TripDurationUi onSelectedOption={handleUISelection} />
            case 'Final':
                return <FinalUi onSelectedOption={handleUISelection} />
            default:
                return null;
        }
    }

    useEffect(() => {
        const lastMsg = messages[messages.length - 1];
        if (lastMsg?.ui == 'Final' && !isFinal) {
            setIsFinal(true);
            setLoading(true);
            setError(null);

            const finalMsg = {
            role: 'user',
            content: 'Okay Great!',
            };
            const newMessages = [...messages, finalMsg];
            setMessages(newMessages);

            axios.post('/api/aimodal', {
            message: newMessages,
            isFinal: true
            })
            .then(result => {
                if (result.data.error) throw new Error(result.data.error);

                setMessages(prev => [...prev, {
                role: 'assistant',
                content: JSON.stringify(result.data.trip_plan, null, 2),
                ui: 'completed'
                }]);
                console.log('Trip Plan:', result.data);
                
                // Call callback with trip data
                if (onTripComplete && result.data.trip_plan) {
                    onTripComplete(result.data.trip_plan);
                }
            })
            .catch(error => {
                let errorMessage = "Something went wrong. Please try again.";
                if (error.response?.status === 503) {
                errorMessage = "The AI service is temporarily busy. Please try again in a moment.";
                } else if (error.response?.status === 429) {
                errorMessage = "Too many requests. Please wait a moment before trying again.";
                } else if (error.response?.data?.error) {
                errorMessage = error.response.data.error;
                } else if (error.message) {
                errorMessage = error.message;
                }
                setError(errorMessage);
                setMessages(prev => [...prev, {
                role: 'assistant',
                content: `❌ ${errorMessage}`
                }]);
            })
            .finally(() => {
                setLoading(false);
            });
        }
    }, [messages, isFinal]);


    const retryLastMessage = () => {
        if (messages.length > 0 && messages[messages.length - 1].role === 'user') {
            const lastUserMessage = messages[messages.length - 1].content;
            setUserInput(lastUserMessage);
            setMessages(prev => {
                const filtered = prev.slice(0, -1);
                if (filtered.length > 0 && filtered[filtered.length - 1].content.startsWith('❌')) {
                    return filtered.slice(0, -1);
                }
                return filtered;
            });
        }
    }

    return (
        <div className='flex flex-col h-full md:h-[85vh]'>
            <section className='flex-1 overflow-y-auto p-4 space-y-2'>
                {messages.length === 0 && (
                    <div className='flex justify-center items-center h-full text-gray-500 p-4'>
                        <div className='text-center'>
                            <p className='text-lg mb-2'>👋 Welcome to <span className='font-semibold text-blue-400'>VagaBond!</span></p>
                            <p>Tell me where you&apos;d like to go and I&apos;ll help you plan your trip.</p>
                        </div>
                    </div>
                )}
                
                {messages.map((msg: Message, index) => {
                    const isError = msg.content.startsWith('❌');
                    return msg.role === 'user' ? (
                        <div className='flex justify-end' key={index}>
                            <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg'>
                                {msg.content}
                            </div>
                        </div>
                    ) : (
                        <div className='flex justify-start' key={index}>
                            <div className={`max-w-2xl px-4 py-2 rounded-lg ${
                                isError 
                                    ? 'bg-red-100 text-red-800 border border-red-200' 
                                    : 'bg-gray-200 text-black'
                            }`}>
                                {isError && <AlertCircle className="inline w-4 h-4 mr-2" />}
                                {msg.content}
                                {!isError && RenderGenerativeUI(msg.ui ?? '')}
                            </div>
                        </div>
                    )
                })}

                {loading && (
                    <div className='flex justify-start'>
                        <div className='max-w-lg bg-gray-200 text-black px-4 py-2 rounded-lg flex items-center'>
                            <Loader className='animate-spin w-4 h-4 mr-2' />
                            Thinking...
                        </div>
                    </div>
                )}
            </section>

            {error && (
                <div className='px-4 py-2 bg-red-50 border-l-4 border-red-400 mx-4'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center'>
                            <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                            <span className='text-red-700 text-sm'>{error}</span>
                        </div>
                        <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={retryLastMessage}
                            className="ml-2"
                        >
                            Retry
                        </Button>
                    </div>
                </div>
            )}

            <section className='p-4'>
                <div className='border rounded-2xl shadow-blue-400 shadow-[0_0_15px] p-4 relative'>
                    <Textarea 
                        placeholder='Type something .......'
                        className='w-full md:text-lg text-xs h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none'
                        onChange={(e) => setUserInput(e.target.value)}
                        value={userInput}
                        onKeyPress={handleKeyPress}
                        disabled={loading}
                    />
                    <Button 
                        size={'icon'} 
                        className='absolute bottom-6 right-6 cursor-pointer hover:bg-blue-800 disabled:opacity-50' 
                        onClick={() => onSend()}
                        disabled={loading || !userInput.trim()}
                    >
                        {loading ? <Loader className='h-4 w-4 animate-spin' /> : <Send className='h-4 w-4' />}
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default ChatBox
