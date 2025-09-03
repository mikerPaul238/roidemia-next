import dynamic from 'next/dynamic';
import React, { FC } from 'react';
import PackageService from '@/services/PackageService';
import PurchaseService from '@/services/PurchaseService';
import { Metadata } from 'next';
import { getUserId } from '@/action/server';

const Purchase = dynamic(() => import('@/components/Purchase'), {
    ssr: false,
});

export const metadata: Metadata = {
    title: 'エネキューブのチャージ',
};

interface PurchaseProps {
    params: {};
}

const fetchPackage = async (userId: string) => {
    const result = await PackageService.getPackage(userId);
    return result?.packages || [];
};

const fetchEnergyCube = async (userId: string) => {
    const result = await PurchaseService.energyCube(userId);
    return result || 0;
};

const PurchasePage: FC<PurchaseProps> = async ({}) => {
    const userId = getUserId();

    const [packages, energyCube] = await Promise.all([fetchPackage(userId), fetchEnergyCube(userId)]);

    return (
        <main className="max-w-full">
            <Purchase packages={packages} userId={userId} energyCube={energyCube} />
        </main>
    );
};

export default PurchasePage;
