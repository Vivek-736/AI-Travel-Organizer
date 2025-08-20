'use client';

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from './ui/button'
import { SignInButton } from '@clerk/nextjs';

const MenuOptions = [
    {
        name: "Home",
        path: "/"
    },
    {
        name: "Pricing",
        path: "/pricing"
    },
    {
        name: "Contact Us",
        path: "/contact-us"
    }
]

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className='relative flex justify-between items-center p-4'>
            <div className='flex gap-2 items-center'>
                <Image src={"/favicon.png"} width={40} height={40} alt='Travel Favicon' />
                <h2 className='font-bold text-2xl'>VagaBond</h2>
            </div>
            <div className='hidden md:flex gap-8 items-center'>
                {MenuOptions.map((menu, index) => (
                    <Link href={menu.path} key={index}>
                        <h2 className='text-lg hover:scale-105 transition-all hover:text-primary'>
                            {menu.name}
                        </h2>
                    </Link>
                ))}
            </div>
            <SignInButton mode='modal'>
                <Button className='hidden md:block cursor-pointer hover:bg-gradient-to-t hover:to-blue-500 hover:from-blue-400'>Get Started</Button>
            </SignInButton>
            
            <button name='menu-toggle' title='Menu Toggle'
                className='md:hidden flex flex-col justify-center items-center'
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={`bg-gray-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
                <span className={`bg-gray-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`bg-gray-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </button>
            {isOpen && (
                <div className='md:hidden absolute top-full left-0 w-full bg-white flex flex-col items-center gap-6 py-6 shadow-lg'>
                    {MenuOptions.map((menu, index) => (
                        <Link href={menu.path} key={index} onClick={() => setIsOpen(false)}>
                            <h2 className='text-lg hover:scale-105 transition-all hover:text-primary'>
                                {menu.name}
                            </h2>
                        </Link>
                    ))}
                    <SignInButton mode='modal'>
                        <Button onClick={() => setIsOpen(false)}>Get Started</Button>
                    </SignInButton>
                </div>
            )}
        </div>
    )
}

export default Header
