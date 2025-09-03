import React from 'react';
import CubeHistoryList from '@/components/CubeHistories';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'キューブ履歴',
};

const CubeHistory = () => {
    return (
        <div>
            <CubeHistoryList />
        </div>
    );
};

export default CubeHistory;
