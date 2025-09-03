'use client';
import { useAppSelector } from '@/redux/store';
import Link from 'next/link';
import { FaRegUser } from 'react-icons/fa';
import { NEXT_PUBLIC_STUDIO_XROID_URL } from '@/constants';
import { useState } from 'react';
import { IoPersonSharp } from 'react-icons/io5';
import classNames from 'classnames';
import LoginModal, { useLogin } from '../Modals/LoginModal';
import RegisterModal from '../Modals/RegisterModal';
import ForgotModal from '../Modals/ForgotPassModal';

const Header = () => {
    const { open: openLogin, close: closeLogin } = useLogin();
    const user = useAppSelector((state) => state.authReducer.user);
    const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
    const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);
    const [isForgotOpen, setIsForgotOpen] = useState<boolean>(false);

    const handleLoginClick = () => {
        isLoginOpen ? closeLogin() : openLogin();
        setIsLoginOpen(!isLoginOpen);
    };

    return (
        <>
            <header className="lg:fixed top-0 right-0 left-[250px] h-14 z-[51]  lg:flex items-center justify-center lg:bg-[#424242]">
                <div className="right-8 top-[3%] lg:top-1/2 -translate-y-[50%] flex items-center justify-end absolute w-[250px] ">
                    <div className="relative">
                        {!user ? (
                            <button onClick={handleLoginClick} className="flex items-center gap-x-2">
                                <span className="text-sm font-bold text-white">ログイン</span>
                            </button>
                        ) : (
                            <div className="hidden lg:flex items-center gap-x-2">
                                <Link
                                    target="_blank"
                                    href={NEXT_PUBLIC_STUDIO_XROID_URL}
                                    className="flex px-1 rounded-md border border-[#999999] h-8 gap-x-2 items-center"
                                >
                                    <img src="/svg/logo-outline.svg" className="h-full object-contain" alt="" />
                                    <span className="text-[#999999] font-bold">作る</span>
                                </Link>

                                <button
                                    onClick={handleLoginClick}
                                    className={`text-[#999999] text-2xl  p-[10px]
                                        ${isLoginOpen ? 'rounded-t-lg  bg-[#7f7f7f]' : ''} 
                                        `}
                                >
                                    <IoPersonSharp />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>
            <LoginModal setIsLoginOpen={setIsLoginOpen} />
            <RegisterModal />
            <ForgotModal />
        </>
    );
};

export default Header;
