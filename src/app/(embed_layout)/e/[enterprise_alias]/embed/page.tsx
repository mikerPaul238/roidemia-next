import React, { FC } from 'react';
import ENTERPRISE_ALIAS from '@/constants/enterpriseAlias';
import ChapterService, { ChapterBlocksParams, ChapterParams, ChaptersParams } from '@/services/ChapterService';
import ContentService from '@/services/ContentService';
import { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { getUserId } from '@/action/server';

const KudenEmbed = dynamic(() => import('@/components/Enterprises/Kuden'), {
    ssr: false,
});
interface EmbedPageProps {
    params: {
        enterprise_alias: string;
    };
    searchParams: {
        uid?: string;
        token?: string;
        username?: string;
        content_id?: string;
        chapter_id?: string;
    };
}

const getChapterBlocks = async (chapterId: string, userId: string, token?: string) => {
    let params: ChapterBlocksParams = { userId };
    if (token) params.token = token;
    const result = await ChapterService.getChapterBlocks(chapterId, { userId, token });
    return result?.data || null;
};

const getContent = async (contentId: string) => {
    const result = await ContentService.getContentData(contentId);
    return result?.data || null;
};

const getChapters = async (contentId: string, userId?: string) => {
    let params: ChaptersParams = { contentId };
    if (userId) params.userId = userId;

    const result = await ChapterService.getChapters(params);
    return result?.data || null;
};

const getChapter = async (chapterId: string, token?: string, uid?: string) => {
    let params: ChapterParams = {};
    if (token) params.token = token;
    if (uid) params.userId = uid;
    const result = await ChapterService.getChapterData(chapterId, params);
    return result?.data || null;
};

const checkEnterprise = async (contentId: string) => {
    const result = await ContentService.checkEnterprise(contentId);
    return result?.data || true;
};

export async function generateMetadata(
    { params, searchParams }: EmbedPageProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const { content_id = '', chapter_id = '', token = '', uid = getUserId(), } = searchParams;

    if (!content_id || !chapter_id) return {};

    // fetch data
    const contentResult = await getContent(content_id);
    const chapterResult = await getChapter(chapter_id, token, uid);

    let title = 'Xroid β';
    let description = 'AIメンターを「作れて、話せて、シェアできる」新時代の学校';
    let thumbnailUrl = '';

    if (contentResult?.title) title = chapterResult?.chapter?.title;
    if (chapterResult?.chapter?.separateSettings?.title) title = chapterResult?.chapter?.separateSettings?.title;

    if (contentResult?.description) description = contentResult?.description;
    if (chapterResult?.chapter?.description) description = chapterResult?.chapter?.description;
    if (chapterResult?.chapter?.separateSettings?.description)
        description = chapterResult?.chapter?.separateSettings?.description;

    if (contentResult?.thumbnail) thumbnailUrl = contentResult?.thumbnail ?? '';
    if (chapterResult?.chapter?.thumbnail) thumbnailUrl = chapterResult?.chapter?.thumbnail;
    if (chapterResult?.chapter?.separateSettings?.thumbnail)
        thumbnailUrl = chapterResult?.chapter?.separateSettings?.thumbnail;

    return {
        title: title,
        description: description,
        openGraph: {
            type: 'website',
            title: title,
            description: description,
            images: [
                {
                    url: thumbnailUrl,
                },
            ],
        },
    };
}

const EmbedPage: FC<EmbedPageProps> = async ({ params, searchParams }) => {
    const { enterprise_alias } = params;
    const { chapter_id = '', content_id = '', uid = getUserId(), username = 'Kudenユーザー' } = searchParams;

    if (!content_id || !chapter_id) return notFound();

    const [chapterDetail, chapterBlocks, chapterList, disableEndButton] = await Promise.all([
        getChapter(chapter_id, uid),
        getChapterBlocks(chapter_id, uid),
        getChapters(content_id, uid),
        checkEnterprise(content_id),
    ]);

    const isNotFound = Object.keys(chapterDetail).length == 0;

    if (isNotFound) return notFound();

    switch (enterprise_alias.toLowerCase()) {
        case ENTERPRISE_ALIAS.KUDEN:
            return (
                <KudenEmbed
                    chapterId={chapter_id}
                    userId={uid}
                    contentId={content_id}
                    userName={username}
                    chapters={chapterList?.chapters}
                    chapterBlocks={chapterBlocks}
                    disableEndButton={disableEndButton}
                />
            );
        default:
            return notFound();
    }
};

export default EmbedPage;
