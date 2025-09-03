import ChapterService from '@/services/ChapterService';
import useSWR from 'swr';

const fetcher = async (chapterId: string) => {
    if (!chapterId) return null;

    return await ChapterService.getChapterData(chapterId);
};

const useChapter = (chapterId: string) => {
    const { data, error, isLoading, isValidating, mutate } = useSWR(`/client/chapters/${chapterId}`, () =>
        fetcher(chapterId)
    );

    return { data, error, isLoading, isValidating, mutate };
};

export default useChapter;
