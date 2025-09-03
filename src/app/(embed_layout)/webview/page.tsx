import { getUserId, getUsername } from '@/action/server';
import WebviewPage from '@/components/Webview';
import ChapterService, { ChapterBlocksParams, ChapterParams, ChaptersParams } from '@/services/ChapterService';
import ContentService from '@/services/ContentService';
import UserService from '@/services/UserService';
import { Metadata, ResolvingMetadata } from 'next';
import dynamic from 'next/dynamic';
import { notFound } from 'next/navigation';
import { FC } from 'react';

const Conversation = dynamic(() => import('@/components/Chapter/Conversation'), {
    ssr: false,
});

interface EmbedPageProps {
    params: {};
    searchParams: {
        deviceId?: string;
        token?: string;
        username?: string;
        content_id?: string;
        chapter_id?: string;
        xtoken?: string;
        uid?: string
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

const getUserInfo = async (xtoken: string) => {
    const user = await UserService.getUserWithXToken(xtoken);
    return user || null;
};

export async function generateMetadata(
    { params, searchParams }: EmbedPageProps,
    parent: ResolvingMetadata
): Promise<Metadata> {
    const { content_id = '', chapter_id = '', token = '', uid = getUserId() } = searchParams;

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
    let {
        chapter_id = '',
        content_id = '',
        deviceId = getUserId(),
        username = getUsername(),
        token = '',
        xtoken = '',
    } = searchParams;

    if (!content_id || !chapter_id) return notFound();

    const [content, chapterDetail, chapterBlocks, chapterList] = await Promise.all([
        getContent(content_id),
        getChapter(chapter_id, token),
        getChapterBlocks(chapter_id, deviceId, token),
        getChapters(content_id, deviceId),
    ]);
    let userInfo = null;

    if (xtoken) {
        userInfo = await getUserInfo(xtoken);
        const isUserNull = Object.keys(userInfo).length == 0;
        if (isUserNull) return notFound();
        deviceId = userInfo?.uid;
        username = userInfo?.displayName;
    }

    const isNotFound = Object.keys(chapterDetail).length == 0;

    if (isNotFound) return notFound();

    const studioId = chapterDetail?.creator?.studioId ?? '';
    const userId = content?.userId ?? '';

    return (
        <WebviewPage
            content={content}
            nickname={studioId ?? userId}
            chapterId={chapter_id}
            userId={deviceId}
            contentId={content_id}
            userName={username}
            chapterDetail={chapterDetail}
            chapters={chapterList?.chapters}
            chapterBlocks={chapterBlocks}
            type="webview"
            userInfo={userInfo}
        />
    );
};

export default EmbedPage;
