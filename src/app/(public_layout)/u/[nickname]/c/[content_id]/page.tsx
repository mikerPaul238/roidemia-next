import { getApiConfig, getUserId } from '@/action/server';
import ChapterService, { ChaptersParams } from '@/services/ChapterService';
import ContentService from '@/services/ContentService';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import React, { FC } from 'react';

const ContentOverview = dynamic(() => import('@/components/Content/ContentOverview'), {
    ssr: false,
});
interface ContentListProps {
    params: {
        nickname: string;
        content_id: string;
        token: string;
    };
    searchParams: { uid?: string };
}

const getContent = async (contentId: string, token?: string) => {
    const config = getApiConfig();
    const result = await ContentService.getContentData(contentId, token, config);
    return result?.data || null;
};

const getChapters = async (contentId: string, userId?: string) => {
    let params: ChaptersParams = { contentId };
    if (userId) params.userId = userId;
    const config = getApiConfig();
    const result = await ChapterService.getChapters(params, config);
    return result?.data || null;
};

const ContentListPage: FC<ContentListProps> = async ({ params, searchParams }) => {
    const { nickname, content_id, token = '' } = params;
    const { uid = getUserId() } = searchParams;

    const [content, chapterList] = await Promise.all([getContent(content_id, token), getChapters(content_id, uid)]);

    const isNotFound = Object.keys(content).length == 0;

    if (isNotFound) return notFound();

    return (
        <main className="max-w-full flex h-full">
            <div className="flex-1 max-w-full">
                <ContentOverview
                    userId={uid}
                    nickname={nickname}
                    contentId={content_id}
                    content={content}
                    chapters={chapterList?.chapters}
                />
            </div>
        </main>
    );
};

export default ContentListPage;
