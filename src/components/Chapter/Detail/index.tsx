'use client';
import ChatProvider from '@/contexts/ChatProvider';
import { useChapterLikeQuantity } from '@/hooks/data';
import ChapterService from '@/services/ChapterService';
import { Chapters } from '@/types/chapter';
import { CharacterBlock } from '@/types/character';
import { Content } from '@/types/content';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
import { CiHeart } from 'react-icons/ci';
import { FaHeart } from 'react-icons/fa';
import { HiMicrophone } from 'react-icons/hi';
import { IoIosShareAlt } from 'react-icons/io';
import { IoChevronBack, IoMic, IoMicOff } from 'react-icons/io5';
import { LuVolume2 } from 'react-icons/lu';
import { RWebShare } from 'react-web-share';
import Conversation from '../Conversation';
import NextButton from '../Partials/NextButton';
import PreviousButton from '../Partials/PreviousButton';
import Dictaphone from '../Partials/Dictaphone';

interface ChapterDetailProps {
    params: {
        nickname: string;
        content_id: string;
        chapter_id: string;
    };
    searchParams: { uid: string; token?: string };
    content: Content;
    chapterDetail: any;
    chapterBlocks: CharacterBlock;
    chapterList: Chapters;
    deepLink: any;
    username: string;
    uid: string;
}

const ChapterDetail: FC<ChapterDetailProps> = ({
    params,
    searchParams,
    chapterList,
    content,
    deepLink,
    chapterBlocks,
    chapterDetail,
    username,
    uid,
}) => {
    const router = useRouter();
    const { nickname, content_id, chapter_id } = params;
    const { token } = searchParams;

    const [isLoading, setIsLoading] = useState(false);
    const { data, mutate } = useChapterLikeQuantity({ chapterId: chapter_id, userId: uid });

    // set loading to false after data is loaded
    useEffect(() => {
        setIsLoading(false);
    }, []);

    useEffect(() => {
        if (!chapterList?.chapters.length) return;
        const chapter = chapterList?.chapters.find((chapter) => chapter?.id === chapterDetail?.chapter?.id);
        if (!chapter || chapter.isDisabled) {
            router.push(`/u/${nickname}/c/${content?.id}/s/${chapterList.chapters[0].id}`);
        }
    }, [chapterList]);

    const onToggleLike = async (e: any) => {
        e.stopPropagation();
        await ChapterService.toggleLikeChapter(chapter_id, uid);
        mutate();
    };

    return (
        <ChatProvider>
            <div className="h-[calc(100vh-64px)] overflow-hidden flex flex-1">
                <div className="flex-1 w-full px-5 flex justify-center items-center gap-x-3 py-6 relative">
                    <Link
                        href={`/u/${nickname}/c/${content_id}`}
                        className="absolute left-[10px] top-[27px] hidden pc:block"
                    >
                        <button className="w-[30px] h-[30px] rounded-full border-[1px] border-[#D9D9D9] flex items-center justify-center text-[#7A7A7A] disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[#cccccc8e]">
                            <IoChevronBack size={18} />
                        </button>
                    </Link>

                    <div className="h-full flex items-center relative">
                        <PreviousButton
                            userId={uid}
                            token={token}
                            nickname={nickname}
                            contentId={content_id}
                            chapterId={chapter_id}
                            chapters={chapterList?.chapters}
                            setIsLoading={setIsLoading}
                        />

                        <div className="absolute bottom-0 right-0 left-0 flex flex-col items-center gap-y-4 pb-6">
                            {/* <button className="text-[#8c8c8c] flex flex-col items-center gap-y-1"> */}
                            {/* <IoMicOff className="text-[28px]" /> */}
                            {/* <IoMic className="text-[28px]" />
                            </button> */}

                            <button className="text-[#8c8c8c] flex flex-col items-center gap-y-1">
                                <LuVolume2 className="text-[28px]" />
                                <span className="whitespace-nowrap text-xs">読み上げ</span>
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 h-full pc:max-w-[460px] fixed top-0 left-0 right-0 bottom-0 z-40 pc:relative pc:z-0">
                        <Conversation
                            content={content}
                            nickname={nickname}
                            chapterId={chapter_id}
                            userId={uid}
                            contentId={content_id}
                            userName={username}
                            chapterDetail={chapterDetail}
                            chapters={chapterList?.chapters}
                            chapterBlocks={chapterBlocks}
                            type="default"
                            isAllChapterLoading={isLoading}
                            isPreview={!!token}
                            token={token}
                        />
                    </div>
                    <div className="h-full flex items-center relative">
                        <NextButton
                            userId={uid}
                            nickname={nickname}
                            contentId={content_id}
                            chapterId={chapter_id}
                            chapters={chapterList?.chapters}
                            token={token}
                            setIsLoading={setIsLoading}
                        />
                        <div className="absolute bottom-0 right-0 left-0 flex flex-col items-center gap-y-4 pb-6">
                            <button onClick={onToggleLike} className="text-[#8c8c8c] flex flex-col items-center">
                                {data?.liked ? (
                                    <FaHeart className="text-[22px] text-primary" />
                                ) : (
                                    <CiHeart className="text-[28px]" />
                                )}
                                <span className="whitespace-nowrap text-xs">いいね</span>
                            </button>
                            <RWebShare
                                data={{
                                    url: deepLink,
                                }}
                            >
                                <button className="text-[#8c8c8c] flex flex-col items-center">
                                    <IoIosShareAlt className="text-[28px]" />
                                    <span className="whitespace-nowrap text-xs">シェア</span>
                                </button>
                            </RWebShare>
                        </div>
                    </div>
                </div>
            </div>
        </ChatProvider>
    );
};

export default ChapterDetail;
