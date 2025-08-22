import React from 'react'
import { Button } from './ui/button'
import { View } from 'lucide-react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const FinalUi = ({ onSelectedOption }: any) => {
    return (
        <div className='mt-4 space-y-4'>
            <div className='text-center p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border'>
                <div className='text-4xl mb-2'>🎉✈️🎒</div>
                <h2 className='text-xl font-bold text-gray-800 mb-2'>
                    Thanks for choosing VagaBond! 
                </h2>
                <p className='text-gray-600 mb-4'>
                    Your amazing trip itinerary is ready! 🌟
                </p>
                <div className='flex justify-center space-x-2 text-2xl'>
                    <span>🏖️</span>
                    <span>🗺️</span>
                    <span>📸</span>
                    <span>🎯</span>
                    <span>💫</span>
                </div>
            </div>

            <div className='grid grid-cols-1 gap-2'>
                <Button
                    className='flex items-center justify-center cursor-pointer space-x-2 p-3 h-auto'
                    onClick={() => onSelectedOption('Plan another trip')}
                >
                    <View className='h-4 w-4' />
                    <span className='text-sm'>View Trip</span>
                </Button>
            </div>

            <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-4'>
                <h3 className='font-medium text-yellow-800 mb-2 flex items-center'>
                    💡 Quick Travel Tips
                </h3>
                <ul className='text-sm text-yellow-700 space-y-1'>
                    <li>• Pack light and smart 🎒</li>
                    <li>• Keep digital copies of documents 📱</li>
                    <li>• Stay hydrated and have fun! 💧</li>
                </ul>
            </div>

            <div className='text-center pt-2'>
                <p className='text-xs text-gray-500 mb-2'>How was your experience?</p>
                <div className='flex justify-center space-x-2'>
                    {['😍', '😊', '😐', '😕', '😞'].map((emoji, index) => (
                        <button
                            key={index}
                            className='text-2xl hover:scale-110 transition-transform'
                            onClick={() => onSelectedOption(`Feedback: ${emoji}`)}
                        >
                            {emoji}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FinalUi
