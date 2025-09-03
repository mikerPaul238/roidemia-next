'use client';
import { Content } from '@/types/content';
import { FC, useEffect, useMemo, useState } from 'react';
import { FaAngleRight, FaChevronDown } from 'react-icons/fa';
import ContentItem from './Partials/ContentItem';
import ContentService from '@/services/ContentService';
import { ANDOM_TOP_LIMIT } from '@/constants/pagination';
interface Props {
    title: string;
}

const eneColorItem = {
    title: '',
    thumbnail: '/img/enecolor-placeholder.jpg',
    author: {
        avatar: '/img/andom.png',
        authorName: 'エネカラー診断',
    },
    isEneColor: true,
} as Content;

const AndomList: FC<Props> = ({ title }) => {
    const [contentAndomList, setContentAndomList] = useState<Content[]>([eneColorItem]);
    const [pageNumber, setPageNumber] = useState<number>(Number(1));
    const [totalPages, setTotalPages] = useState<number>(Number(0));
    const [loading, setLoading] = useState<boolean>(false);

    const fetchAndomList = async (page: number) => {
        setLoading(true);
        await ContentService.getAndomContent(page, ANDOM_TOP_LIMIT)
            .then(({ data }) => {
                const { pageNumber, totalPages, andomContents = [] } = data;
                setPageNumber(Number(pageNumber));
                setTotalPages(Number(totalPages));
                setContentAndomList((prev) => [...prev, ...andomContents]);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchAndomList(pageNumber);
    }, [pageNumber]);

    const isLoadMore = useMemo(() => {
        return pageNumber < totalPages && !loading;
    }, [pageNumber, totalPages, loading]);

    return (
        <div className="flex flex-col px-4 my-4">
            <div className="hidden lg:flex flex-col">
                <h3 className="font-bold text-white">{title}</h3>
                <div className="grid my-5 justify-center gap-x-2 gap-y-5 grid-cols-2 min-[1150px]:grid-cols-3 min-[1280px]:grid-cols-4 min-[1580px]:grid-cols-6">
                    {contentAndomList?.map((item) => <ContentItem key={item.id} item={item} />)}
                </div>

                {loading && (
                    <div className="mx-auto w-12 h-12 rounded-full animate-spin border-2 border-solid border-blue-500 border-t-transparent"></div>
                )}

                {isLoadMore && (
                    <div className="flex justify-end mt-3">
                        <button
                            onClick={() => setPageNumber(pageNumber + 1)}
                            className="text-primary text-xs flex items-center gap-x-1"
                        >
                            <span className="">もっと見る</span>
                            <FaChevronDown className="translate-y-[2px]" />
                        </button>
                    </div>
                )}
            </div>

            <div className="flex flex-col gap-y-[10px] lg:hidden">
                <div className="flex items-center justify-between">
                    <h3 className="text-primary font-bold flex-1">{title}</h3>
                    {isLoadMore && (
                        <button
                            onClick={() => setPageNumber(pageNumber + 1)}
                            className="flex gap-x-1 items-center text-[#d4d4d4]"
                        >
                            <span className="text-sm">もっと</span>
                            <FaAngleRight />
                        </button>
                    )}
                </div>
                <div className="flex gap-x-5 overflow-hidden overflow-x-auto">
                    {contentAndomList?.map((item) => <ContentItem key={item.id} item={item} />)}
                </div>
            </div>
        </div>
    );
};

export default AndomList;
