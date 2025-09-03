import ChapterService, { ChapterParams } from '@/services/ChapterService';
import useSWR from 'swr';

const fetcher = async (chapterId: string, token: string, uid?: string) => {
    if (!chapterId) return null;

    const params: ChapterParams = {};

    if (token) {
        params.token = token;
    }

    if (uid) {
        params.userId = uid;
    }

    return await ChapterService.getChapterData(chapterId, params);
};

const useChapterData = (chapterId: string, token: string, uid?: string) => {
    const { data, error, isLoading, isValidating, mutate } = useSWR(`/chapter/${chapterId}?token=${token}`, () =>
        fetcher(chapterId, token, uid)
    );

    return { data, error, isLoading, isValidating, mutate };
};

export default useChapterData;
