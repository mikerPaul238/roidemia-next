import ChapterService from '@/services/ChapterService';
import useSWR from 'swr';

const fetcher = async (contentId: string, userId: string) => {
    if (!contentId) return null;

    return await ChapterService.getChapters({ contentId, userId });
};

const useChapterList = (contentId: string, userId: string) => {
    const { data, error, isLoading, isValidating, mutate } = useSWR('/chapter-list', () => fetcher(contentId, userId));

    return { data, error, isLoading, isValidating, mutate };
};

export default useChapterList;
