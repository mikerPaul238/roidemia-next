import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
    title: '見つかりません',
};

const NotFoundPage = () => {
    return (
        <div className="flex items-center justify-center h-[100dvh] bg-gray-100">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
                <p className="text-md text-gray-600 mb-5">アクセスしようとしたページが見つかりません。</p>
                <Link className="center text-blue-600" href="/">
                    ホームへ
                </Link>
            </div>
        </div>
    );
};

export default NotFoundPage;
