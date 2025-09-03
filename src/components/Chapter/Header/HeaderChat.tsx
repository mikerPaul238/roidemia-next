import { Chapter, ChapterDetail } from '@/types/chapter';
import { Popover } from 'antd';
import { FC } from 'react';
import { SlOptionsVertical } from 'react-icons/sl';
import ChapterList from './ChapterList';
import Link from 'next/link';
import { IoChevronBack } from 'react-icons/io5';
import Dictaphone from '../Partials/Dictaphone';

interface HeaderChatProps {
    chapterDetail: ChapterDetail;
    chapters: Chapter[];
    nickname: string;
    contentId: string;
    chapterId: string;
    setIsDictaphone: (value: boolean) => void;
    setInputValue: (value: string) => void;
    sendQuestion: (value: string) => void;
    isStart: boolean;
    isDictaphone: boolean;
}

const HeaderChat: FC<HeaderChatProps> = ({
    chapterDetail,
    chapters,
    nickname,
    contentId,
    chapterId,
    isStart,
    setInputValue,
    sendQuestion,
    setIsDictaphone,
    isDictaphone,
}) => {
    return (
        <div className="h-[60px] border-b-[1px] border-[#CAD8F5] flex items-center justify-between px-5">
            <div className="flex flex-1 gap-x-4">
                <Link href={`/u/${nickname}/c/${contentId}`} className="mt-[10px] pc:hidden">
                    <IoChevronBack size={18} />
                </Link>

                <Dictaphone
                    isStart={isStart}
                    onListening={setInputValue}
                    onSubmit={sendQuestion}
                    setIsDictaphone={setIsDictaphone}
                    isDictaphone={isDictaphone}
                />

                <div className="flex items-center gap-x-3 text-primary">
                    <span className="text-base font-semibold">{chapterDetail?.chapter?.chapterIndex + 1}</span>

                    {chapterDetail?.chapter?.thumbnail && (
                        <img
                            src={chapterDetail?.chapter?.thumbnail}
                            alt=""
                            className="h-9 w-9 rounded-md object-cover"
                        />
                    )}

                    <span className="text-lg text-sky-800 font-medium line-clamp-1">
                        {chapterDetail?.chapter?.title}
                    </span>
                </div>
            </div>

            <Popover
                className="xl:hidden"
                trigger="click"
                placement="bottomRight"
                content={
                    <ChapterList chapters={chapters} nickname={nickname} contentId={contentId} chapterId={chapterId} />
                }
            >
                <button className="px-4">
                    <SlOptionsVertical />
                </button>
            </Popover>
        </div>
    );
};

export default HeaderChat;
