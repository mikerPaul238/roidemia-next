'use client';
import Image from 'next/image';
import { useState } from 'react';
import { useLogin } from '../Modals/LoginModal';
import { useAppSelector } from '@/redux/store';
import { NO_AVATAR_URL } from '@/constants';

const HeaderMobile = () => {
    const { open: openLogin, close: closeLogin } = useLogin();
    const user = useAppSelector((state) => state.authReducer.user);
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    const handleLoginClick = () => {
        isLoginOpen ? closeLogin() : openLogin();
        setIsLoginOpen(!isLoginOpen);
    };

    return (
        <header className="py-1 px-4 flex justify-between items-center fixed top-0 left-0 right-0 z-[51] bg-[#282828] lg:hidden">
            <Image width={25} height={25} src={'/img/xroidβ.png'} className="w-10 h-10 rounded-full" alt="" />

            <div className="flex gap-x-2 items-center">
                {user ? (
                    <img
                        onClick={handleLoginClick}
                        src={user?.photoURL || NO_AVATAR_URL}
                        className="w-7 h-7 rounded-full object-cover"
                        alt=""
                    />
                ) : (
                    <p onClick={handleLoginClick} className="text-[#CC0100] text-white">
                        ログイン
                    </p>
                )}
            </div>
        </header>
    );
};

export default HeaderMobile;
