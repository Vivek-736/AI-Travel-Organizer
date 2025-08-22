import ChatBox from '@/components/ChatBox'
import React from 'react'

const CreateTripPage = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5 px-10'>
            <div>
                <ChatBox />
            </div>
            <div>
                Map and trip plan to display
            </div>
        </div>
    )
}

export default CreateTripPage
