'use client';
import { USER_CONTENT_LIMIT } from '@/constants/pagination';
import { useAppSelector } from '@/redux/store';
import ContentService from '@/services/ContentService';
import { Content } from '@/types/content';
import { FC, useEffect, useMemo, useState } from 'react';
import { FaAngleRight, FaChevronDown } from 'react-icons/fa';
import ContentItem from './Partials/ContentItem';
import React from 'react';

const UserList: FC = () => {
    const user = useAppSelector((state) => state.authReducer.user);

    const [contentList, setContentList] = useState<Content[]>([]);
    const [pageNumber, setPageNumber] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(Number(1));
    const [loading, setLoading] = useState<boolean>(true);

    const handleLoadMore = async () => {
        await fetchUserList(pageNumber + 1).then(({ pageNumber, totalPages, onlyMeContents = [] }) => {
            setPageNumber(Number(pageNumber));
            setTotalPages(Number(totalPages));
            setContentList((prev) => [...prev, ...onlyMeContents]);
        });
    };

    const fetchUserList = async (pagenumber: number) => {
        setLoading(true);
        const result = await ContentService.getUserContent(pagenumber, USER_CONTENT_LIMIT, user?.uid ?? '');
        setLoading(false);
        return result?.data;
    };

    const isLoadMore = useMemo(() => {
        return pageNumber < totalPages && !loading;
    }, [pageNumber, totalPages, loading]);

    useEffect(() => {
        if (!user) {
            return;
        }

        (async () => {
            const { pageNumber, totalPages = 1, onlyMeContents = [] } = await fetchUserList(1);
            setPageNumber(pageNumber);
            setTotalPages(totalPages);
            setContentList(onlyMeContents);
        })();
    }, [user]);

    if (!user) return null;

    return (
        <div className="flex flex-col px-4 mb-4 mt-9">
            <div className="lg:flex flex-col hidden">
                <h3 className="font-bold text-white">自作コンテンツ </h3>
                <div className="my-5 justify-center gap-x-2 gap-y-5 grid grid-cols-2 min-[1150px]:grid-cols-3 min-[1280px]:grid-cols-4 min-[1580px]:grid-cols-6">
                    {contentList?.map((item) => <ContentItem key={item.id} item={item} />)}
                </div>

                {loading && (
                    <div
                        className="mx-auto w-12 h-12 rounded-full animate-spin
                              border-2 border-solid border-blue-500 border-t-transparent"
                    ></div>
                )}

                <div className="flex justify-end mt-3">
                    <button className="text-primary text-xs flex items-center gap-x-1">
                        {isLoadMore && (
                            <>
                                <span onClick={handleLoadMore} className="">
                                    もっと見る
                                </span>
                                <FaChevronDown className="translate-y-[2px]" />
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-y-[10px] lg:hidden">
                <div className="flex items-center justify-between">
                    <h3 className="text-primary font-bold flex-1">自作コンテンツ </h3>
                    {isLoadMore && (
                        <button onClick={handleLoadMore} className="flex gap-x-1 items-center text-[#d4d4d4]">
                            <span className="text-sm">もっと</span>
                            <FaAngleRight />
                        </button>
                    )}
                </div>
                <div className="flex gap-x-5 overflow-hidden overflow-x-auto">
                    {contentList?.map((item) => <ContentItem key={item.id} item={item} />)}
                </div>
            </div>
        </div>
    );
};

export default UserList;
