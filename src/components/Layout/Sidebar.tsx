'use client';
import { HiChevronDoubleLeft } from 'react-icons/hi';
import { COOKIE_XROID_USER_ID_KEY, NO_IMAGE_URL } from '@/constants';
import { CHAPTER_HISTORY_STATUS } from '@/constants/chapter';
import { NAV_LINKS } from '@/constants/links';
import { NO_IMAGE } from '@/constants/placeholder';
import { CHAPTER_DETAIL_PATH_REGEX } from '@/constants/regex';
import { useChapterData, useChapterList } from '@/hooks/data';
import cn from '@/utils/cn';
import { uuid } from '@/utils/common';
import Cookies from 'js-cookie';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { LazyImage } from '../UI';
import ContentService from '@/services/ContentService';
import { Chapter } from '@/types/chapter';
import { setChapterDisabled } from '@/utils/setChapterDisabled';

const Sidebar = () => {
    const pathname = usePathname();
    const { chapter_id, content_id, nickname } = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();

    const token = searchParams.get('token') ?? '';
    const uid = Cookies.get(COOKIE_XROID_USER_ID_KEY) ?? uuid();
    const { data: chapterList, mutate: refreshChapterList } = useChapterList(content_id as string, uid);
    const { data: chapterData } = useChapterData(chapter_id as string, token, uid);
    const [chapterListData, setchapterListData] = useState<Chapter[]>([]);

    const linkChapter = (chapterId: string) => {
        router.push(`/u/${nickname}/c/${content_id}/s/${chapterId}${token ? `?token=${token}` : ''}`);
        refreshChapterList();
        router.refresh();
    };

    useEffect(() => {
        const fetchContentData = async () => {
            try {
                if (!content_id) return;
                // @ts-ignore
                const result = await ContentService.getContentData(content_id);
                let contentData = result?.data;
                if (contentData?.isAbleSkip) {
                    let newChapterList = setChapterDisabled({
                        userId: uid,
                        creatorId: contentData?.userId || '',
                        chapters: chapterList?.data?.chapters || [],
                    });

                    return setchapterListData(newChapterList || []);
                }
                setchapterListData(chapterList?.data?.chapters || []);
            } catch (error) {
                console.error('error', error);
            }
        };
        fetchContentData();
    }, [content_id, chapterList]);

    const chapterStatusText = useCallback((status: string) => {
        switch (status) {
            case CHAPTER_HISTORY_STATUS.FINISHED:
                return <span className="font-bold">済</span>;
            case CHAPTER_HISTORY_STATUS.READING:
                return <span>中</span>;
            default:
                return <span></span>;
        }
    }, []);

    const bottomContent = useMemo(() => {
        const isChapterDetailRoute = CHAPTER_DETAIL_PATH_REGEX.test(pathname);

        if (isChapterDetailRoute) {
            return (
                <div className="flex flex-col gap-y-3 px-3  mt-[247px] h-[57vh]">
                    <div className="flex gap-x-3">
                        <div className="w-24 h-24 rounded-md overflow-hidden">
                            <LazyImage alt="" src={chapterData?.data?.chapter?.thumbnail || NO_IMAGE} width={96} />
                        </div>

                        <div className="flex-1 flex flex-col gap-y-1 text-sm text-[#8c8c8c] justify-center">
                            <span className="font-bold">{chapterData?.data?.chapter?.title}</span>
                            <span className="text-xs">
                                作者：
                                <span className="text-white">
                                    {chapterData?.data?.creator?.studioName
                                        ? chapterData?.data?.creator?.studioName
                                        : chapterData?.data?.creator?.authorName}
                                </span>
                            </span>
                        </div>
                    </div>

                    <div className="max-h-auto mb-1 overflow-hidden overflow-y-auto">
                        <div className="mt-4 flex flex-col gap-1">
                            {chapterListData?.map((chapter, index: number) => (
                                <button
                                    onClick={() => !chapter.isDisabled && linkChapter(chapter.id)}
                                    key={index}
                                    className={cn(
                                        'flex py-2 items-center rounded-lg transition-all px-3 text-gray-500',
                                        {
                                            'bg-[#646464] text-[#cfcfcf]':
                                                chapter.readStatus === CHAPTER_HISTORY_STATUS.FINISHED ||
                                                chapter.readStatus === CHAPTER_HISTORY_STATUS.READING,
                                            'bg-[#ededed] text-gray-800': chapter.id === chapter_id,
                                            'opacity-50 cursor-not-allowed': chapter.isDisabled,
                                        }
                                    )}
                                    disabled={chapter.isDisabled}
                                >
                                    <img
                                        src={chapter.thumbnail || NO_IMAGE_URL}
                                        className="h-10 w-10 object-fit rounded-md"
                                        alt=""
                                    />
                                    <span className={cn('flex-1 mx-2 text-base line-clamp-1 text-start')}>
                                        {chapter.title}
                                    </span>

                                    {chapterStatusText(chapter.readStatus)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <div className="mt-auto flex flex-col items-center gap-y-1 py-2 group cursor-pointer">
                <span className="text-[#8c8c8c]">Xroidについて</span>

                <div className="w-[60%] mx-auto rounded-full bg-[#8c8c8c] h-[2px]"></div>

                <div className=" hidden group-hover:block transition-all duration-500">
                    <div className="flex flex-col py-3 pl-[15px] text-[#8c8c8c] gap-y-[6px]">
                        <Link href="/terms-of-service" className="text-sm hover:text-primary">
                            利用規約
                        </Link>
                        <Link href="/policy" className="text-sm hover:text-primary">
                            サービス概要
                        </Link>
                        <Link href="/inquiry" className="text-sm hover:text-primary">
                            サポート
                        </Link>
                        <Link href="https://www.andom.co.jp/" target="_blank" className="text-sm hover:text-primary">
                            運営会社 Andom.inc
                        </Link>
                    </div>
                </div>
            </div>
        );
    }, [pathname, chapterListData, chapterData, chapter_id, linkChapter]);

    return (
        <aside
            className={cn(
                'lg:flex flex-col min-h-full bg-[#282828] z-20 hidden h-[100dvh] overflow-hidden overflow-y-auto w-[250px] fixed top-0 bottom-0 left-0'
            )}
        >
            <div className="flex-col">
                <div className="flex items-center justify-between">
                    <Link href={'/'} className="flex items-center p-2 mb-2 w-fit">
                        <Image width={75} height={75} src={'/svg/logo.svg'} alt="" />
                        <Image width={100} height={40} src={'/img/name.png'} alt="" />
                    </Link>

                    <button className="text-[#d4d4d4] text-[28px] mx-4 brightness-75 hover:brightness-100 transition-all">
                        <HiChevronDoubleLeft />
                    </button>
                </div>

                <div className="px-[6px] flex flex-col">
                    {NAV_LINKS?.map((link) => (
                        <Link
                            href={link.href}
                            key={link.href}
                            className={cn('px-[10px] py-2 rounded-md', {
                                'text-[#54c1f9] bg-[#424242]': pathname === link.href,
                            })}
                        >
                            <button
                                className={cn('grid grid-cols-[24px,auto] gap-x-3 items-center', {
                                    'text-[#d4d4d4]': pathname !== link.href,
                                    'text-[#54c1f9]': pathname === link.href,
                                })}
                            >
                                <span>{link.icon}</span>
                                <span className={cn('text-start font-bold')}>{link.name}</span>
                            </button>
                        </Link>
                    ))}
                </div>
            </div>

            {bottomContent}
        </aside>
    );
};

export default Sidebar;
