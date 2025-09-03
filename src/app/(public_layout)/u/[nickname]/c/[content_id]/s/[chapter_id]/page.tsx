import React, { FC } from 'react';
import ChapterService, { ChapterBlocksParams, ChapterParams, ChaptersParams } from '@/services/ChapterService';
import { notFound } from 'next/navigation';
import { Metadata, ResolvingMetadata } from 'next';
import ContentService from '@/services/ContentService';
import { getApiConfig, getUserId, getUsername } from '@/action/server';
import ChapterDetail from '@/components/Chapter/Detail';
import { setChapterDisabled } from '@/utils/setChapterDisabled';

interface ChapterDetailProps {
    params: {
        nickname: string;
        content_id: string;
        chapter_id: string;
    };
    searchParams: { uid: string; token: string; username: string };
}

const getChapterBlocks = async (chapterId: string, userId: string, token?: string) => {
    let params: ChapterBlocksParams = { userId };
    if (token) params.token = token;
    const config = getApiConfig();
    const result = await ChapterService.getChapterBlocks(chapterId, { userId, token }, config);
    return result?.data || null;
};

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

const getChapter = async (chapterId: string, token?: string, uid?: string) => {
    let params: ChapterParams = {};
    if (token) params.token = token;
    if (uid) params.userId = uid;
    const config = getApiConfig();
    const result = await ChapterService.getChapterData(chapterId, params, config);
    return result?.data || null;
};

const getDeepLink = async (contentId: string, chapterId: string) => {
    const result = await ChapterService.onGetDeepLink(contentId, chapterId);
    return result?.data || '';
};

export async function generateMetadata(
    { params, searchParams }: ChapterDetailProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const { content_id, chapter_id } = params;
    const { uid = getUserId(), token = '' } = searchParams;

    // fetch data
    const contentResult = await getContent(content_id, token);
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

const ChapterDetailPage: FC<ChapterDetailProps> = async ({ params, searchParams }) => {
    const { nickname, chapter_id, content_id } = params;
    const { uid = getUserId(), username = getUsername(), token = '' } = searchParams;

    const [content, chapterDetail, chapterBlocks, chapterList, deepLink] = await Promise.all([
        getContent(content_id, token),
        getChapter(chapter_id, token, uid),
        getChapterBlocks(chapter_id, uid, token),
        getChapters(content_id, uid),
        getDeepLink(content_id, chapter_id),
    ]);

    const isNotFound = Object.keys(chapterDetail).length == 0 || Object.keys(content).length == 0;

    if (isNotFound) return notFound();

    const studioId = chapterDetail?.creator?.studioId ?? '';
    const userId = content?.userId ?? '';

    if (![studioId, userId].includes(nickname)) return notFound();
    if (!content?.isAbleSkip) {
        chapterList.chapters = setChapterDisabled({
            userId: uid,
            creatorId: content?.userId ?? '',
            chapters: chapterList.chapters || [],
        });
    }

    return (
        <ChapterDetail
            params={params}
            searchParams={searchParams}
            chapterList={chapterList}
            content={content}
            deepLink={deepLink}
            chapterBlocks={chapterBlocks}
            chapterDetail={chapterDetail}
            uid={uid}
            username={username}
        />
    );
};

export default ChapterDetailPage;
