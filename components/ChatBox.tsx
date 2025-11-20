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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onTripComplete?: (tripData: any) => void;
}

const ChatBox = ({ initialMessage, onTripComplete }: ChatBoxProps) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isFinal, setIsFinal] = useState<boolean>(false);
    const [hasInitialized, setHasInitialized] = useState<boolean>(false);
    const [isInitialMessage, setIsInitialMessage] = useState<boolean>(false);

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

            // Only add AI response if not in final mode
            if (!isFinal) {
                setMessages((prev: Message[]) => [...prev, {
                    role: 'assistant',
                    content: result?.data?.resp,
                    ui: result?.data?.ui
                }]);
            }
            
            // Reset initial message flag after first response
            if (isInitialMessage) {
                setIsInitialMessage(false);
            }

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
            setIsInitialMessage(true);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <div className='flex flex-col flex-1 overflow-hidden'>
            {/* Messages Container - Scrollable */}
            <div className='flex-1 overflow-y-auto px-6 py-6 space-y-4 scroll-smooth'>
                {messages.length === 0 && (
                    <div className='flex justify-center items-center h-full'>
                        <div className='text-center max-w-md space-y-4'>
                            <div className='w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-4xl'>
                                🌍
                            </div>
                            <div>
                                <h3 className='text-2xl font-bold text-gray-900 mb-2'>Ready to explore the world?</h3>
                                <p className='text-gray-600'>Tell me about your dream destination and I&apos;ll create a personalized itinerary just for you!</p>
                            </div>
                        </div>
                    </div>
                )}
                
                {messages.map((msg: Message, index) => {
                    // Skip the first user message if it was the initial auto-sent message
                    if (index === 0 && isInitialMessage && msg.role === 'user') {
                        return null;
                    }
                    const isError = msg.content.startsWith('❌');
                    return msg.role === 'user' ? (
                        <div className='flex justify-end animate-in slide-in-from-right duration-300' key={index}>
                            <div className='max-w-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white px-5 py-3 rounded-2xl rounded-tr-sm shadow-lg'>
                                <p className='text-sm leading-relaxed'>{msg.content}</p>
                            </div>
                        </div>
                    ) : (
                        <div className='flex justify-start animate-in slide-in-from-left duration-300' key={index}>
                            <div className='flex gap-3 max-w-3xl'>
                                <div className='w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold flex-shrink-0 mt-1'>
                                    AI
                                </div>
                                <div className={`flex-1 px-5 py-3 rounded-2xl rounded-tl-sm shadow-md ${
                                    isError 
                                        ? 'bg-red-50 text-red-900 border border-red-200' 
                                        : 'bg-white border border-gray-200'
                                }`}>
                                    {isError && <AlertCircle className="inline w-4 h-4 mr-2 text-red-500" />}
                                    <p className='text-sm leading-relaxed text-gray-800'>{msg.content}</p>
                                    {!isError && RenderGenerativeUI(msg.ui ?? '')}
                                </div>
                            </div>
                        </div>
                    )
                })}

                {loading && (
                    <div className='flex justify-start animate-in fade-in duration-300'>
                        <div className='flex gap-3'>
                            <div className='w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold'>
                                AI
                            </div>
                            <div className='bg-white border border-gray-200 px-5 py-3 rounded-2xl rounded-tl-sm shadow-md flex items-center gap-2'>
                                <div className='flex gap-1'>
                                    <div className='w-2 h-2 bg-blue-500 rounded-full animate-bounce' style={{animationDelay: '0ms'}}></div>
                                    <div className='w-2 h-2 bg-blue-500 rounded-full animate-bounce' style={{animationDelay: '150ms'}}></div>
                                    <div className='w-2 h-2 bg-blue-500 rounded-full animate-bounce' style={{animationDelay: '300ms'}}></div>
                                </div>
                                <span className='text-sm text-gray-600'>Thinking...</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Error Banner */}
            {error && (
                <div className='mx-6 mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-2'>
                            <AlertCircle className="w-5 h-5 text-red-500" />
                            <span className='text-red-800 text-sm font-medium'>{error}</span>
                        </div>
                        <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={retryLastMessage}
                            className="border-red-300 text-red-700 hover:bg-red-100"
                        >
                            Retry
                        </Button>
                    </div>
                </div>
            )}

            {/* Input Section - Fixed at Bottom */}
            <div className='border-t bg-white/80 backdrop-blur-sm px-6 py-4'>
                <div className='max-w-4xl mx-auto'>
                    <div className='relative flex items-end gap-3'>
                        <div className='flex-1 relative'>
                            <Textarea 
                                placeholder='Type your message here...'
                                className='w-full text-base h-14 min-h-14 max-h-32 bg-white border-2 border-gray-200 rounded-2xl px-4 py-3 pr-12 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:border-transparent resize-none transition-all'
                                onChange={(e) => setUserInput(e.target.value)}
                                value={userInput}
                                onKeyPress={handleKeyPress}
                                disabled={loading}
                                rows={1}
                            />
                        </div>
                        <Button 
                            size={'icon'} 
                            className='h-14 w-14 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg disabled:opacity-50 transition-all' 
                            onClick={() => onSend()}
                            disabled={loading || !userInput.trim()}
                        >
                            {loading ? <Loader className='h-5 w-5 animate-spin' /> : <Send className='h-5 w-5' />}
                        </Button>
                    </div>
                    <p className='text-xs text-gray-500 mt-2 text-center'>Press Enter to send, Shift + Enter for new line</p>
                </div>
            </div>
        </div>
    )
}

export default ChatBox
