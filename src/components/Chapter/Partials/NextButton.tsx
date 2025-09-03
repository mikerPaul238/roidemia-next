'use client';
import { useChapterList } from '@/hooks/data';
import { Chapter } from '@/types/chapter';
import { useRouter } from 'next/navigation';
import React, { FC, useMemo } from 'react';
import { FaChevronRight } from 'react-icons/fa';

interface Props {
    userId: string;
    nickname: string;
    contentId: string;
    chapterId: string;
    chapters: Chapter[];
    token?: string;
    setIsLoading: (value: boolean) => void;
}

const NextButton: FC<Props> = ({ userId, nickname, contentId, chapterId, chapters, token, setIsLoading }) => {
    const router = useRouter();
    const { mutate: refreshChapterList } = useChapterList(contentId, userId);

    const nextChapter = () => {
        const currentIndex = chapters?.findIndex((chapter) => chapter.id === chapterId);
        if (currentIndex === -1 || currentIndex === (chapters?.length ?? 0) - 1) return;
        router.push(
            `/u/${nickname}/c/${contentId}/s/${chapters?.[currentIndex! + 1].id}${token ? `?token=${token}` : ''}`
        );
        refreshChapterList();
        router.refresh();
    };

    const isUnableNext = useMemo(() => {
        const currentIndex = chapters?.findIndex((chapter) => chapter.id === chapterId);
        if (currentIndex === -1 || currentIndex === (chapters?.length ?? 0) - 1) return true;
        if (chapters[currentIndex + 1]?.isDisabled === true) return true;
        return false;
    }, [chapters, chapterId]);

    const isLastChapter = (currentChapterId: string, chapters: Chapter[]) => {
        if (!chapters || chapters.length === 0) return true;
        return chapters.findIndex(chapter => chapter.id === currentChapterId) === chapters.length - 1;
    };
    return (
        <button
            onClick={nextChapter}
            disabled={isUnableNext || isLastChapter(chapterId, chapters)}
            className="translate-x-[2px] w-[50px] h-[50px] rounded-full border border-[#D9D9D9] flex items-center justify-center text-[#7A7A7A] disabled:cursor-not-allowed disabled:opacity-50"
        >
            <FaChevronRight className="text-[28px]" />
        </button>
    );
};

export default NextButton;
