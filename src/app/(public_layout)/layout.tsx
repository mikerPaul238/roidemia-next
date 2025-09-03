import React from 'react';
import dynamic from 'next/dynamic';
import Footer from '@/components/Layout/Footer';
import Sidebar from '@/components/Layout/Sidebar';

const Header = dynamic(() => import('@/components/Layout/Header'), {
    ssr: false,
});

export default async function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Header />
            <div className="min-h-[100dvh] relative flex">
                <Sidebar />
                <div className="lg:pt-16 lg:pl-[250px] w-full relative">{children}</div>
            </div>
            <Footer />
        </>
    );
}
