'use client';
import Tag from '@/components/Chapter/Partials/Tag';
import { FaHeart, FaShare } from 'react-icons/fa';
import { RWebShare } from 'react-web-share';
import { useRouter } from 'next/navigation';
import { FC, useEffect } from 'react';
import { Chapter } from '@/types/chapter';
import { Content } from '@/types/content';
import { NO_IMAGE_URL } from '@/constants';
import ChapterPurchaseStatus from '../Content/Partials/ChapterPurchaseStatus';
import cn from '@/utils/cn';

interface ChapterOverviewProps {
    userId: string;
    nickname: string;
    contentId: string;
    chapterId: string;
    content: Content;
    chapters: Chapter[];
    deepLink: string;
    token?: string;
    chapterStatus?: string;
}

const ChapterOverview: FC<ChapterOverviewProps> = ({
    userId,
    nickname,
    contentId,
    chapterId,
    content,
    chapters,
    deepLink,
    token,
    chapterStatus,
}) => {
    const router = useRouter();
    const { thumbnail, title, description, mentoroids, author, likeCount } = content ?? {};

    useEffect(() => {
        if (!chapters?.length) return;
        const chapter = chapters.find((chapter) => chapter?.id === chapterId);

        if (!chapter || chapter.isDisabled) {
            router.push(`/u/${nickname}/c/${contentId}/s/${chapters[0].id}`);
        }
    }, [chapters, chapterId]);

    const linkChapter = (chapterId: string) => {
        router.push(`/u/${nickname}/c/${contentId}/s/${chapterId}${token ? `?token=${token}` : ''}`);
        router.refresh();
    };

    return (
        <div className="flex flex-col">
            <div className="flex justify-between items-center">
                <span className="text-sky-900 text-xl font-bold line-clamp-1">{title}</span>
                <RWebShare
                    data={{
                        url: deepLink,
                    }}
                >
                    <FaShare className="text-[#7A7A7A]" />
                </RWebShare>
            </div>

            <div className="mt-3 flex items-start gap-2">
                <img src={thumbnail || NO_IMAGE_URL} className="w-32 rounded-[10px] object-cover shadow" alt="" />

                <div className="flex-1 flex flex-col">
                    <div className="flex gap-x-4 gap-y-2 flex-wrap m-2">
                        {author?.authorName != '' && (
                            <Tag tag={`開発者: ${author?.authorName}`} className="!py-1 !px-2" />
                        )}
                    </div>

                    <div className="mt-5 grid grid-cols-3">
                        {mentoroids?.map((mentoroid: any) => (
                            <div key={mentoroid.id} className="flex flex-col items-center gap-y-2">
                                <img src={mentoroid.avatar} className="h-[34px] w-[34px] rounded-full" alt="" />
                                <span className="text-black text-[13px] md:w-[64px] w-[48px] text-center overflow-hidden overflow-ellipsis whitespace-nowrap">
                                    {mentoroid.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-x-10 items-center px-5 mt-3">
                        <span className="flex items-center gap-x-[3px] text-[#968E8E] text-base">
                            {likeCount}
                            <FaHeart className="text-[#FF3333]" />
                        </span>
                    </div>
                </div>
            </div>

            <span className="text-base font-semibold text-sky-600 mt-6">説明</span>
            <span className="text-sky-800 text-base mt-1">{description}</span>

            <span className="mt-5 text-sky-600 text-base font-semibold">
                シナリオ ({!chapters?.length ? '0' : `${chapters.length}`})
            </span>

            <div className="overflow-hidden overflow-y-auto h-[calc(100vh-450px)]">
                <div className="mt-4 flex flex-col gap-1">
                    {chapters?.map((chapter: any, index: number) => (
                        <div
                            onClick={() => !chapter.isDisabled && linkChapter(chapter.id)}
                            key={index}
                            className={cn(
                                'flex h-16 items-center rounded-lg hover:bg-sky-50 transition-all px-3 cursor-pointer',
                                {
                                    '!bg-[#81D4FA]': chapter.id === chapterId,
                                    '!bg-gray-300 cursor-default': chapter.isDisabled,
                                }
                            )}
                        >
                            <span
                                className={cn('text-slate-600 w-5 font-medium', {
                                    'text-white': chapter.id === chapterId,
                                })}
                            >
                                {index + 1}
                            </span>
                            <img src={chapter.thumbnail || NO_IMAGE_URL} className="h-10 w-10 object-fit rounded-md" />
                            <span
                                className={cn('flex-1 mx-2 text-base line-clamp-1 text-start', {
                                    'text-white': chapter.id === chapterId,
                                    'text-sky-800': chapter.id !== chapterId,
                                })}
                            >
                                {chapter.title}
                            </span>
                            <ChapterPurchaseStatus status={chapter.status} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChapterOverview;
