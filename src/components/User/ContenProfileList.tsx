'use client';
import UserService from '@/services/UserService';
import { Content } from '@/types/content';
import React, { FC } from 'react';
import { FaChevronDown, FaRegEye, FaRegHeart } from 'react-icons/fa';
import Image from 'next/image';
import { NO_IMAGE_URL } from '@/constants';
import { useAppSelector } from '@/redux/store';
import { IUser } from '@/types/user';
import { Empty } from 'antd';
import '@/css/antd.css';
import Link from 'next/link';

interface ContentProfileList {
    nickname: string;
}

// eslint-disable-next-line react/display-name
const ContentProfileList: FC<ContentProfileList> = React.memo(({ nickname }) => {
    const user = useAppSelector((state) => state.authReducer.user) || ({} as IUser);

    const [contentLists, setContentLists] = React.useState<{ [key: string]: Content[] }>({
        one: [],
        all: [],
    });
    const [currentPage, setCurrentPage] = React.useState<{ [key: string]: number }>({
        one: 1,
        all: 1,
    });

    const [activeTab, setActiveTab] = React.useState('one');
    const [totalPage, setTotalPage] = React.useState(1);
    const [loading, setLoading] = React.useState(false);

    const fetchContent = async (page: number) => {
        setLoading(true);

        try {
            let result = await UserService.getContentByUserId(nickname, {
                page,
                tab: activeTab === 'one' ? 'new' : 'course',
            });
            setTotalPage(result?.totalPages || 1);

            return result?.contents || [];
        } finally {
            setLoading(false);
        }
    };
    const loadContent = async () => {
        const contents = await fetchContent(currentPage[activeTab]);
        setContentLists((prev) => ({ ...prev, [activeTab]: contents }));
    };

    const handleLoadMore = async () => {
        const newPage = currentPage[activeTab] + 1;
        const contents = await fetchContent(newPage);

        setContentLists((prev) => ({
            ...prev,
            [activeTab]: [...prev[activeTab], ...contents],
        }));
        setCurrentPage((prev) => ({ ...prev, [activeTab]: newPage }));
    };

    React.useEffect(() => {
        loadContent();
    }, [activeTab, user.uid]);

    return (
        <div className="max-w-5xl mx-auto p-4">
            <div className="mt-0 md:mt-4">
                <ul className="flex flex-wrap text-sm font-medium text-center justify-center">
                    <li className="me-2">
                        <Link
                            href="#"
                            onClick={() => setActiveTab('one')}
                            className={`inline-block px-3 py-1 sm:px-6 sm:py-2 border-2 font-semibold text-xs sm:text-sm
                            ${
                                activeTab === 'one'
                                    ? 'border-[2px] border-[solid] border-[#b3b3b3] text-[#f67561] bg-gray-100 rounded-t-lg dark:bg-gray-800 dark:text-[#f67561]'
                                    : 'rounded-t-lg hover:text-gray-600 hover:bg-gray-100 text-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-300'
                            }`}
                        >
                            最新
                        </Link>
                    </li>
                    <li className="me-2">
                        <Link
                            href="#"
                            onClick={() => setActiveTab('all')}
                            className={`inline-block px-3 py-1 sm:px-6 sm:py-2 border-2 font-semibold  text-xs sm:text-sm
                            ${
                                activeTab === 'all'
                                    ? 'border-[2px] border-[solid] border-[#b3b3b3] text-[#f67561] bg-gray-100 rounded-t-lg dark:bg-gray-800 dark:text-[#f67561]'
                                    : 'rounded-t-lg hover:text-gray-600 hover:bg-gray-100 text-gray-100 dark:hover:bg-gray-800 dark:hover:text-gray-300'
                            }`}
                        >
                            コース
                        </Link>
                    </li>
                </ul>
                <hr className="-mt-[15px] border-1 border-solid border-[#b3b3b3]" />
            </div>
            <div className="mt-4">
                {activeTab === 'one' ? (
                    <h3 className="text-xl font-bold text-[white]">最新制作したコース</h3>
                ) : (
                    <h3 className="text-xl font-bold text-[white]">制作したコース</h3>
                )}

                {loading ? (
                    <div className="flex justify-center items-center h-48">
                        <div className="w-12 h-12 rounded-full animate-spin border-2 border-solid border-blue-500 border-t-transparent"></div>
                    </div>
                ) : contentLists[activeTab]?.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-2">
                        {contentLists[activeTab]?.map((item, index) => (
                            <Link
                                href={
                                    item?.author?.studioId
                                        ? `/u/${item?.author?.studioId}/c/${item.id}`
                                        : `/u/${item?.userId}/c/${item.id}`
                                }
                                key={index}
                            >
                                <div className="bg-gray-800 p-2 rounded">
                                    <Image
                                        alt="Play the Music"
                                        className="w-36 h-48 object-cover m-auto rounded"
                                        height="200"
                                        src={item?.thumbnail! || NO_IMAGE_URL}
                                        width="150"
                                    />
                                    <p className="text-sm mt-2 font-bold text-[white]">{item?.title}</p>
                                    <div className="py-1">
                                        <p
                                            className={`text-xs text-gray-400 line-clamp-1 ${item?.description ? '' : 'px-0 pt-[7px] pb-[9px]'}`}
                                        >
                                            {item?.description ? item?.description : ''}
                                        </p>
                                    </div>
                                    <div className="flex items-center text-gray-400 text-sm">
                                        <span className="flex items-center mr-4">
                                            <FaRegEye />
                                            <span className="ml-1">{352}</span>
                                        </span>
                                        <span className="flex items-center">
                                            <FaRegHeart />
                                            <span className="ml-1">{1000}</span>
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <Empty description={false} />
                )}

                <div className="flex justify-end mt-4 mb-8">
                    {activeTab === 'all' && Number(currentPage[activeTab]) !== Number(totalPage) && (
                        <button
                            onClick={handleLoadMore}
                            className="text-xs flex items-center gap-x-2 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition duration-300 ease-in-out"
                        >
                            <span className="tracking-wide font-medium">もっと見る</span>
                            <FaChevronDown className="text-sm" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
});

export default ContentProfileList;
