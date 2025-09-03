'use client';
import { useChapterList } from '@/hooks/data';
import { Chapter } from '@/types/chapter';
import { useRouter } from 'next/navigation';
import React, { FC, useMemo } from 'react';
import { FaChevronLeft } from 'react-icons/fa';

interface Props {
    userId: string;
    nickname: string;
    contentId: string;
    chapterId: string;
    chapters: Chapter[];
    token?: string;
    setIsLoading: (value: boolean) => void;
}

const PreviousButton: FC<Props> = ({ userId, nickname, contentId, chapterId, chapters, token, setIsLoading }) => {
    const router = useRouter();
    const { mutate: refreshChapterList } = useChapterList(contentId, userId);

    const backChapter = () => {
        const currentIndex = chapters?.findIndex((chapter) => chapter.id === chapterId);
        if (currentIndex === -1 || currentIndex === 0) return;
        router.push(
            `/u/${nickname}/c/${contentId}/s/${chapters?.[currentIndex! - 1].id}${token ? `?token=${token}` : ''}`
        );
        refreshChapterList();
        router.refresh();
    };

    const isUnableBack = useMemo(() => {
        const currentIndex = chapters?.findIndex((chapter) => chapter.id === chapterId);
        if (currentIndex === -1 || currentIndex === 0) return true;
        if (chapters[currentIndex - 1]?.isDisabled === true) return true;
        return false;
    }, [chapters, chapterId]);

    return (
        <button
            onClick={backChapter}
            disabled={isUnableBack || chapters?.findIndex((chapter) => chapter.id === chapterId) === 0}
            className="w-[50px] h-[50px] rounded-full border-[1px] border-[#D9D9D9] flex items-center justify-center text-[#7A7A7A] disabled:cursor-not-allowed disabled:opacity-50"
        >
            <FaChevronLeft className="text-[28px] -translate-x-[2px]" />
        </button>
    );
};

export default PreviousButton;
