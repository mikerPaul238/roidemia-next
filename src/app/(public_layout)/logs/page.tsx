import dynamic from 'next/dynamic';
import React, { FC } from 'react';
import { Tabs, TabsProps } from 'antd';
import NavigationBar from '@/components/Layout/NavigationBar';

const FeaturedUsers = dynamic(() => import('@/components/Home/FeaturedUsers'), {
    ssr: false,
});
interface LogsProps {
    params: {};
}

const LogsPage: FC<LogsProps> = async ({ params }) => {
    const tabItems: TabsProps['items'] = [
        {
            key: '1',
            label: 'シナリオ単位',
            children: <></>,
        },
        {
            key: '2',
            label: 'チャプタ単位',
            children: <></>,
        },
    ];

    return (
        <main className="max-w-full flex">
            <div className="flex-1 max-w-full">
                <Tabs className="top-page-tab flex-1" defaultActiveKey="1" items={tabItems} />
            </div>
            <NavigationBar />
        </main>
    );
};

export default LogsPage;
