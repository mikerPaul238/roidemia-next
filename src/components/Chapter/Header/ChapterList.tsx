import ChapterPurchaseStatus from '@/components/Content/Partials/ChapterPurchaseStatus';
import { NO_IMAGE_URL } from '@/constants';
import { Chapter } from '@/types/chapter';
import cn from '@/utils/cn';
import Link from 'next/link';
import { FC } from 'react';

interface ChapterListProps {
    chapters: Chapter[];
    nickname: string;
    contentId: string;
    chapterId: string;
}

const ChapterList: FC<ChapterListProps> = ({ chapters, nickname, contentId, chapterId }) => {
    return (
        <div className="overflow-hidden overflow-y-auto max-h-[70vh]">
            <div className="flex flex-col w-[220px] [&>*:last-child]:border-transparent">
                {chapters?.map((chapter: any, index: number) => (
                    <Link
                        href={`/u/${nickname}/c/${contentId}/s/${chapter.id}`}
                        key={chapter?.id}
                        className={cn(
                            'h-[60px] px-2 border-b-[1px] border-[#A59B9B]  grid grid-cols-[70px,14px,auto,30px] gap-x-[6px] items-center text-[13px] group hover:bg-[#81D4FF] transition-all hover:border-[#81D4FA]',
                            {
                                '!bg-[#81D4FA]': chapter.id === chapterId,
                            }
                        )}
                    >
                        <img
                            src={chapter.thumbnail || NO_IMAGE_URL}
                            className="h-10 w-[52px] object-cover rounded-[10px] mr-7"
                            alt=""
                        />
                        <span
                            className={cn('text-black group-hover:text-white', {
                                'text-white': chapter.id === chapterId,
                            })}
                        >
                            {index + 1}
                        </span>
                        <span
                            className={cn('text-black line-clamp-1 text-start group-hover:text-white', {
                                'text-white': chapter.id === chapterId,
                            })}
                        >
                            {chapter.title}
                        </span>
                        <ChapterPurchaseStatus status={chapter.status} />
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ChapterList;
