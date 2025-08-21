'use client';

import Header from '@/components/Header'
import { UserDetailContext } from '@/context/UserDetailContext';
import { api } from '@/convex/_generated/api'
import { useUser } from '@clerk/nextjs';
import { useMutation } from 'convex/react'
import React, { useContext, useEffect, useState } from 'react'

function Provider({ children }: { children: React.ReactNode }) {
    const { user } = useUser();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [userDetail, setUserDetail] = useState<any>();
    const CreateUser = useMutation(api.user.CreateNewUser);

    useEffect(() => {
        if (user) {
            CreateNewUser();
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user])

    const CreateNewUser = async () => {
        if (user) {
            const result = await CreateUser({
                email: user?.primaryEmailAddress?.emailAddress ?? '',
                name: user?.fullName ?? '',
                imageUrl: user?.imageUrl
            });
            setUserDetail(result);
        }
    }

    return (
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
            <div>
                <Header />
                {children}
            </div>
        </UserDetailContext.Provider>
    )
}

export default Provider

export const useUSerDetail = () => {
    return useContext(UserDetailContext);
}