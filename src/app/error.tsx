'use client';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

export const metadata: Metadata = {
    title: 'エラー',
};

const ErrorPage = () => {
    return (
        <div className="flex items-center justify-center h-[100dvh] bg-gray-100">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">500</h1>
                <p className="text-md text-gray-600 mb-5">システムエラーが発生しました。</p>
                <Link className="center text-blue-600" href="/">
                    ホームへ
                </Link>
            </div>
        </div>
    );
};

export default ErrorPage;
