'use client';

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from './ui/button'
import { SignInButton, UserButton, useUser } from '@clerk/nextjs';
import { History } from 'lucide-react';
import { usePathname } from 'next/navigation';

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
    const { user } = useUser();
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    // Hide header on create-trip page
    if (pathname === '/create-trip') {
        return null;
    }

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
            {!user ? (
                <SignInButton mode='modal'>
                    <Button className='cursor-pointer md:block hidden'>Get Started</Button>
                </SignInButton>) : (
                <div className='hidden md:flex items-center gap-3'>
                    <Link href='/my-trips'>
                        <Button variant="outline" className='gap-2 cursor-pointer'>
                            <History className='w-4 h-4' />
                            My Trips
                        </Button>
                    </Link>
                    <Link href='/create-trip'>
                        <Button className='cursor-pointer'>
                            Create Trip
                        </Button>
                    </Link>
                    <UserButton afterSignOutUrl="/" />
                </div>
            )}
            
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
                    {!user ? (
                    <SignInButton mode='modal'>
                        <Button>Get Started</Button>
                    </SignInButton>) : (
                        <>
                            <Link href='/my-trips' onClick={() => setIsOpen(false)}>
                                <Button variant="outline" className='gap-2'>
                                    <History className='w-4 h-4' />
                                    My Trips
                                </Button>
                            </Link>
                            <Link href='/create-trip' onClick={() => setIsOpen(false)}>
                                <Button>
                                    Create Trip
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}

export default Header
