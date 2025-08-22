import React from 'react'

export const SelectTravelsList = [
    {
        id: 1,
        title: 'Just me',
        desc: 'A solo traveller in exploration',
        icon: '✈️',
        people: '1'
    },
    {
        id: 2,
        title: 'A Couple',
        desc: 'Two hearts seeking adventure together',
        icon: '💑',
        people: '2 people'
    },
    {
        id: 3,
        title: 'Family Trip',
        desc: 'A fun-filled adventure for the whole family',
        icon: '👨‍👩‍👧‍👦',
        people: '3 to 5 people'
    },
    {
        id: 4,
        title: 'Friends',
        desc: 'A group of friends ready for an adventure',
        icon: '👯‍♂️',
        people: '4 to 6 people'
    }
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const GroupSizeUi = ({ onSelectedOption }: any) => {
    return (
        <div className='grid grid-cols-2 md:grid-cols-4 gap-2 items-center mt-1'>
            {SelectTravelsList.map((item, index) => (
                <div key={index} className='p-3 border rounded-2xl bg-white hover:border-primary cursor-pointer' onClick={() => onSelectedOption(item.title + ' : ' + item.people)}>
                    <h2>{item.icon}</h2>
                    <h2>{item.title}</h2>
                </div>
            ))}
        </div>
    )
}

export default GroupSizeUi
