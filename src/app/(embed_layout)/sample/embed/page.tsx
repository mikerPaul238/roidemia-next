import React, { FC } from 'react';
import dynamic from 'next/dynamic';
import { getUsername } from '@/action/server';

const UserEmbed = dynamic(() => import('@/components/Sample/UserEmbed'), {
    ssr: false,
});

interface EmbedPageProps {
    params: {};
    searchParams: {
        content_id?: string;
        chapter_id?: string;
        token?: string;
        nickname?: string;
        width?: number;
        height?: number;
        username?: string;
    };
}

const SampleUserPage: FC<EmbedPageProps> = async ({ searchParams }) => {
    const {
        chapter_id = '',
        content_id = '',
        token = '',
        nickname = '',
        width = 0,
        height = 0,
        username = getUsername(),
    } = searchParams;
    return (
        <UserEmbed
            contentId={content_id}
            chapterId={chapter_id}
            token={token}
            nickname={nickname}
            width={width}
            height={height}
            username={username}
        />
    );
};

export default SampleUserPage;
