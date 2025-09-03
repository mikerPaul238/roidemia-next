'use client';
import { useChapterLikeQuantity } from '@/hooks/data';
import ChapterService from '@/services/ChapterService';
import cn from '@/utils/cn';
import React, { FC } from 'react';
import { IoMdHeart, IoMdHeartEmpty } from 'react-icons/io';
import { IoCloseSharp } from 'react-icons/io5';
import { LiaDonateSolid } from 'react-icons/lia';
import CubeIcon from '../Icons/CubeIcon';
import { FaAnglesRight } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { setCube } from '@/redux/features/cubeSlice';
import { useAppSelector } from '@/redux/store';
import ChapterPurchaseStatus from '../Content/Partials/ChapterPurchaseStatus';
import { NO_IMAGE_URL } from '@/constants';
import { Chapter } from '@/types/chapter';
import { CHAPTER_HISTORY_STATUS } from '@/constants/chapter';
import { useLogin } from '../Modals/LoginModal';

interface EndedChapterModalProps {
    isOpen: boolean;
    onClose: () => void;
    chapterId: string;
    userId: string;
    nextChapter: () => void;
    checkCreator: boolean;
    chapterNext?: Chapter;
}

const EndedChapterModal: FC<EndedChapterModalProps> = ({
    chapterId,
    isOpen,
    onClose,
    userId,
    nextChapter,
    checkCreator,
    chapterNext,
}) => {
    const dispatch = useDispatch();
    const { data, mutate } = useChapterLikeQuantity({ chapterId, userId });
    const user = useAppSelector((state) => state.authReducer.user);
    const { open: openLogin } = useLogin();

    const onToggleLike = async (e: any) => {
        e.stopPropagation();
        await ChapterService.toggleLikeChapter(chapterId, userId);
        mutate();
    };
    const donate = async (cube: string) => {
        if (user) {
            await ChapterService.donate(chapterId, cube)
                .then((result) => {
                    dispatch(setCube(result.energyCube));
                    toast.success('投げ銭しました。');
                })
                .catch(() => {
                    toast.error('投げ銭が失敗しました。');
                });
        } else {
            openLogin();
        }
    };

    return (
        <div
            className={cn('absolute top-0 left-0 right-0 bottom-0 bg-black/20 flex items-center justify-center z-10', {
                '!hidden': !isOpen,
            })}
        >
            <div className="w-[370px] max-w-[calc(100%-40px)] bg-white rounded-[10px] px-5 pt-8 pb-4 flex flex-col items-center relative gap-y-7">
                <button onClick={onClose} className="absolute top-3 right-3 text-3xl">
                    <IoCloseSharp />
                </button>
                <span className="text-base pc:text-lg font-bold text-black text-center">
                    ご購読ありがとうございます。 <br />
                    面白かったら、いいねをお願いします。
                </span>
                <span className="text-[26px] text-black font-bold">{data?.likeCount}</span>
                <button className="text-[#CC0100]" onClick={onToggleLike}>
                    {data?.liked ? <IoMdHeart className="text-[68px]" /> : <IoMdHeartEmpty className="text-[68px]" />}
                </button>
                {!checkCreator && (
                    <div className="flex items-center justify-between w-full px-5 text-white">
                        <LiaDonateSolid size={30} color="#FFAB2E" />
                        <button
                            onClick={() => donate('50')}
                            className="flex items-center justify-center space-x-2 py-1 rounded-[10px] w-[100px] bg-gradient-linear "
                        >
                            <span>50</span>
                            <div className="w-[25px] h-[25px]">
                                <CubeIcon />
                            </div>
                        </button>
                        <button
                            onClick={() => donate('100')}
                            className="flex items-center justify-center space-x-2 py-1 rounded-[10px] w-[100px] bg-gradient-linear"
                        >
                            <span>100</span>
                            <div className="w-[25px] h-[25px]">
                                <CubeIcon />
                            </div>
                        </button>
                    </div>
                )}
                {chapterNext && (
                    <div onClick={nextChapter} className="flex flex-col w-full hover:bg-sky-100 my-2">
                        <div className="flex justify-center bg-indigo-600 hover:bg-indigo-700 text-white text-[14px] font-bold p-2">
                            次のチャプターへ
                        </div>
                        <div className="flex h-[50px] px-2 items-center transition-all bg-white shadow-md ">
                            {chapterNext?.readStatus === CHAPTER_HISTORY_STATUS.READING && (
                                <div className="absolute top-0 left-0 " />
                            )}
                            <img
                                src={chapterNext.thumbnail || NO_IMAGE_URL}
                                className="h-10 w-10 object-fit rounded-md"
                                alt=""
                            />
                            <span className="flex-1 mx-2 text-lg text-gray-800 line-clamp-1 text-start">
                                {chapterNext.title}
                            </span>
                            <ChapterPurchaseStatus status={chapterNext.status} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EndedChapterModal;
