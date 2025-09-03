import ContentService from '@/services/ContentService';
import useSWR from 'swr';

const fetcher = async (contentId: string) => {
    if (!contentId) return null;

    return await ContentService.getContentData(contentId);
};

const useContent = (contentId: string) => {
    const { data, error, isLoading, isValidating, mutate } = useSWR(`/client/contents/${contentId}`, () =>
        fetcher(contentId)
    );

    return { data, error, isLoading, isValidating, mutate };
};

export default useContent;
