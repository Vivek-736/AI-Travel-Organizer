import React from 'react'

export const SelectBudgetOptions = [
    {
        id: 1,
        title: 'Cheap',
        desc: 'Stay conscious of costs',
        icon: '💸',
        color: 'bg-green-100 text-green-600'
    },
    {
        id: 2,
        title: 'Moderate',
        desc: 'Balance in cost and comfort',
        icon: '🏨',
        color: 'bg-yellow-100 text-yellow-600'
    },
    {
        id: 3,
        title: 'Luxury',
        desc: 'Indulge in finest experiences',
        icon: '💎',
        color: 'bg-red-100 text-red-600'
    },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BudgetUi = ({ onSelectedOption }: any) => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 items-center mt-1'>
            {SelectBudgetOptions.map((item) => (
                <div key={item.id} className={`p-4 border rounded-lg ${item.color} hover:bg-white hover:text-black hover:border-primary hover:border cursor-pointer`} onClick={() => onSelectedOption(item.title + " : " + item.desc)}>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm">{item.desc}</p>
                    <span className="text-2xl">{item.icon}</span>
                </div>
            ))}
        </div>
    )
}

export default BudgetUi
