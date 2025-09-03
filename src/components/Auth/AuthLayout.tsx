'use client';
import React, { ReactNode, useMemo } from 'react';
import styles from '../../css/Login.module.css';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { AUTH } from '@/constants/auth';

interface Props {
    children: ReactNode;
    title: string;
}

const AuthLayout = ({ children, title }: Props) => {
    const searchParams = useSearchParams();

    const titleHeader = useMemo(() => {
        const auth = searchParams.get('auth');

        return auth == AUTH.xroid ? 'Xroid Studio' : 'Xroid';
    }, [searchParams]);

    return (
        <div className="bg-white min-w-fit h-[100vh] flex justify-center">
            <div className="bg-white border-solid border-8 rounded-3xl border-black my-auto mx-2">
                <div className={`${styles.container} xl:w-[500px] w-[400px]`}>
                    <div className="flex justify-center relative pb-5">
                        <img src="/xRoidFavicon.ico" alt="logo" className="w-[50px] absolute top-0 left-0" />
                        <div className="text-black font-bold font-sans text-[32px] text-center">{titleHeader}</div>
                    </div>
                    <div className="text-center mb-5 text-black font-bold font-sans">{title}</div>
                    {children}
                    <div className="flex items-center justify-end mt-2">
                        <Link
                            href="/terms-of-service"
                            target="_blank"
                            className="text-[#717171] text-[12px] border-none"
                        >
                            利用規約
                        </Link>
                        <Link href="/policy" target="_blank" className="text-[#717171] text-[12px] ml-5 border-none">
                            プライバシーポリシー
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
