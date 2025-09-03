import dynamic from 'next/dynamic';
import React, { FC } from 'react';
import { Tabs, TabsProps } from 'antd';
import NavigationBar from '@/components/Layout/NavigationBar';

const FeaturedUsers = dynamic(() => import('@/components/Home/FeaturedUsers'), {
    ssr: false,
});
interface MyLloydProps {
    params: {};
}

const MyLloydPage: FC<MyLloydProps> = async ({ params }) => {
    const tabItems: TabsProps['items'] = [
        {
            key: '1',
            label: 'お気に入り',
            children: <></>,
        },
        {
            key: '2',
            label: 'オリジナル',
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

export default MyLloydPage;
