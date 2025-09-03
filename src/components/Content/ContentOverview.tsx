'use client';
import { NO_IMAGE_URL } from '@/constants';
import { CHAPTER_HISTORY_STATUS } from '@/constants/chapter';
import { Chapter } from '@/types/chapter';
import { Content } from '@/types/content';
import Link from 'next/link';
import { FC, useEffect, useState } from 'react';
import { IoMdMore } from 'react-icons/io';
import { IoChevronBack } from 'react-icons/io5';
import { useRouter } from 'next/navigation';
import ChapterService from '@/services/ChapterService';
import cn from '@/utils/cn';
import { setChapterDisabled } from '@/utils/setChapterDisabled';
import CubeIcon from '../Icons/CubeIcon';
import { formatNumber } from '@/utils/common';
import { useAppSelector } from '@/redux/store';
import ChapterPurchaseStatus from './Partials/ChapterPurchaseStatus';

interface ContentOverviewProps {
    userId: string;
    nickname: string;
    contentId: string;
    content: Content;
    chapters: Chapter[];
}

const ContentOverview: FC<ContentOverviewProps> = ({ userId, nickname, contentId, content, chapters }) => {
    const { thumbnail, title, description, mentoroids, author, likeCount } = content ?? {};
    const router = useRouter();
    const [listChapter, setListChapter] = useState<Chapter[]>(chapters);
    const [totalCubeChapter, setTotalCubeChapter] = useState(0);
    const cube = useAppSelector((state) => state.cubeReducer.cube);

    useEffect(() => {
        getChapters(contentId, userId).then((result) => {
            let total = 0;
            for (let chapter of result) {
                total += chapter.energyCube;
            }
            setTotalCubeChapter(total);

            if (content?.isAbleSkip || content?.isAbleSkip == undefined) {
                let newChapterList = setChapterDisabled({
                    userId,
                    creatorId: content?.userId || '',
                    chapters: result,
                });
                return setListChapter(newChapterList);
            }
            setListChapter(result);
        });
    }, [contentId, content, userId]);

    const getChapters = async (contentId: string, userId?: string) => {
        const result = await ChapterService.getChapters({ contentId, userId });
        return result?.data?.chapters || [];
    };

    const linkChapter = (chapterId: string) => {
        router.push(`/u/${nickname}/c/${contentId}/s/${chapterId}`);
    };

    return (
        <div className="relative content-overview h-full flex flex-col">
            <div className="flex items-center justify-between pr-[29px] pl-[20px] h-[60px] pc:hidden">
                <div className="flex items-center">
                    <Link href="/" className="pr-[20px]">
                        <IoChevronBack size={18} color="white" />
                    </Link>
                    <span className="text-black text-xl font-bold">{title}</span>
                </div>
                <IoMdMore className="" size={18} />
            </div>
            <div className="flex px-8 w-full max-w-[900px] mx-auto py-5 flex-1">
                <div className="flex flex-col lg:flex-row gap-x-[26px] items-start">
                    <div className="lg:min-w-[250px] flex flex-col mb-[24px]">
                        <img
                            src={thumbnail || NO_IMAGE_URL}
                            className="h-full lg:w-[250px] rounded-[10px] object-contain"
                            alt=""
                        />
                        <p className="text-[14px] font-[700] text-white text-center mt-[24px] hidden lg:block">
                            {formatNumber(totalCubeChapter)} エネキューブ
                        </p>
                    </div>

                    <div className="flex flex-col flex-1 w-full">
                        <span className="text-white text-2xl font-[700] mb-[8px]">{title}</span>
                        {description && <span className="text-white font-[400]">{description}</span>}
                        <div className="flex flex-col gap-y-3 mt-5 flex-1">
                            <div className=" ">
                                <span className="font-bold text-white text-2xl">コース詳細</span>
                                <div className="text-primary flex items-center justify-end text-[12px] font-[500]">
                                    手持ちのエネキューブ:
                                    <div className="w-[16px] h-[16px] mx-[4px]">
                                        <CubeIcon />
                                    </div>{' '}
                                    {formatNumber(cube)}
                                </div>
                                <div className="text-white flex items-center justify-between text-[12px] mt-2">
                                    <div className="">構成: {listChapter?.length ?? 0}チャプター</div>
                                    <div className="mr-3">
                                        <span>受講料</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 relative">
                                <div className="lg:min-w-[500px] w-full">
                                    <div className="flex flex-col">
                                        {listChapter?.map((chapter, index) => (
                                            <div
                                                onClick={() => !chapter.isDisabled && linkChapter(chapter.id)}
                                                key={index}
                                                className={cn(
                                                    'flex h-18 px-3 py-2 items-center hover:bg-[#cccccc8e] transition-all cursor-pointer border-b-[1px] border-solid border-[#cccccca4]',
                                                    {
                                                        'opacity-50 cursor-not-allowed': chapter.isDisabled,
                                                    }
                                                )}
                                            >
                                                {chapter?.readStatus === CHAPTER_HISTORY_STATUS.FINISHED && (
                                                    <div className="absolute top-0 left-0 border-t-[14px] border-r-[14px] border-t-[#CC0100] border-r-transparent" />
                                                )}
                                                <img
                                                    src={chapter.thumbnail || NO_IMAGE_URL}
                                                    className="h-10 w-10 object-fit rounded-md"
                                                    alt=""
                                                />
                                                <span className="flex-1 mx-2 text-[14px] text-white line-clamp-1 text-start">
                                                    <span className="pr-[8px]">{index + 1}.</span> {chapter.title}
                                                </span>
                                                <ChapterPurchaseStatus
                                                    status={chapter.status}
                                                    cube={chapter.energyCube ?? 0}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContentOverview;
