import ChapterService from '@/services/ChapterService';
import useSWR from 'swr';

interface Params {
    chapterId: string;
    userId: string;
}

const useChapterLikeQuantity = ({ chapterId, userId }: Params) => {
    const { data, error, isLoading, isValidating, mutate } = useSWR(
        `/client/chapters/${chapterId}/like?deviceId=${userId}&getData=true`,
        () => ChapterService.getLikeQuantity(chapterId, userId)
    );

    return { data, error, isLoading, isValidating, mutate };
};

export default useChapterLikeQuantity;
