'use client';
import UserService from '@/services/UserService';
import { Content } from '@/types/content';
import moment from 'moment';
import Link from 'next/link';
import { FC, useState } from 'react';
import { BsClock } from 'react-icons/bs';
import LoadMore from '../Common/LoadMore';

interface ContentListProps {
    initialContentList: Content[];
    maxPage: number;
    nickname: string;
}

const ContentList: FC<ContentListProps> = ({ initialContentList = [], maxPage, nickname }) => {
    const [contentList, setContentList] = useState<Content[]>(initialContentList);
    const [currentPage, setCurrentPage] = useState(1);

    const handleLoadMore = async () => {
        const { contents } = await UserService.getContent(nickname, {
            page: currentPage + 1,
        });
        setContentList([...contentList, ...contents]);
        setCurrentPage(currentPage + 1);
    };

    return (
        <div className="flex flex-col">
            <div className="my-5 justify-center gap-[10px] lg:gap-5 grid grid-cols-2 min-[500px]:grid-cols-3 min-[650px]:grid-cols-4 min-[800px]:grid-cols-4 lg:grid-cols-2 min-[1200px]:grid-cols-3 min-[1400px]:grid-cols-4 min-[1600px]:grid-cols-4 min-[1800px]:grid-cols-4 min-[2000px]:grid-cols-4 px-5">
                {contentList.map((content) => (
                    <Link
                        href={`/u/${nickname}/c/${content.id}`}
                        key={content.id}
                        title={content.title}
                        className="aspect-[166/236] rounded-[10px] overflow-hidden relative col-span-1"
                    >
                        <img
                            src={content.thumbnail as string}
                            alt={content.title as string}
                            className="object-cover w-full h-full"
                        />

                        <div className="absolute pc:hidden top-2 right-2 px-[10px] py-[1px] bg-[#0000009E] rounded-[5px] text-white text-[10px] font-bold">
                            {content.chapterCount}
                        </div>

                        <div className="hidden pc:flex absolute bottom-0 left-0 right-0 flex-col items-center px-3 bg-[#0000009C] gap-y-1 text-white py-2">
                            <span title={content.title} className="text-sm font-bold line-clamp-2 text-center">
                                {content.title}
                            </span>

                            <div className="flex items-center gap-x-4">
                                <span className="text-[11px]">Chapter: {content.chapterCount}</span>

                                <div className="flex items-center gap-x-1">
                                    <BsClock />
                                    <span className="text-[10px] italic">
                                        {moment(new Date(content?.createdAt).toISOString()).format('YYYY/MM/DD')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <LoadMore isShow={currentPage < maxPage} onTrigger={handleLoadMore} />
        </div>
    );
};

export default ContentList;
