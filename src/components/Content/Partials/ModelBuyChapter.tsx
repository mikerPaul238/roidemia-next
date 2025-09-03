import { Modal } from '@mui/material';
import React from 'react';
import { IoClose } from 'react-icons/io5';
import CubeIcon from '@/components/Icons/CubeIcon';
import { useAppSelector } from '@/redux/store';
import { Chapter } from '@/types/chapter';
import { formatNumber } from '@/utils/common';
import { useLogin } from '@/components/Modals/LoginModal';
interface Props {
    isOpen: boolean;
    onClose: () => void;
    onBuyChapter: () => void;
    onPurchase: () => void;
    chapter: Chapter;
    price?: number;
}
const BuyChapterModal = ({ isOpen, onClose, onBuyChapter, onPurchase, chapter, price }: Props) => {
    const cube = useAppSelector((state) => state.cubeReducer.cube);
    const user = useAppSelector((state) => state.authReducer.user);
    const { open: openLogin } = useLogin();

    const onSubmitPurchase = () => {
        if (user) {
            onPurchase();
        } else {
            openLogin();
        }
    };

    const onSubmitBuyChapter = () => {
        if (user) {
            onBuyChapter();
        } else {
            openLogin();
        }
    };

    if (!chapter) return null;

    return (
        <Modal className="flex items-center justify-center" open={isOpen}>
            <div className="flex flex-col py-5 px-5 rounded-[20px] border border-primary bg-[#ece6ed] w-[400px]">
                <div className="flex justify-center relative">
                    <span className="text-xl font-bold text-black">エネルギー購入</span>

                    <button onClick={onClose} className="absolute right-0 top-1/2 -translate-y-1/2">
                        <IoClose className="text-3xl" />
                    </button>
                </div>

                <div className="flex flex-col text-center items-center justify-center px-2 gap-y-4 text-[16px] text-black">
                    <span className="mt-5">「 {chapter.title} 」のコンテンツを購入しますか？</span>

                    <div className="flex items-center gap-x-2">
                        <span className="flex-1">
                            保有エネキューブ：<span className="font-bold">{formatNumber(cube)}</span>
                        </span>
                    </div>
                </div>

                <div className="flex flex-col">
                    <button
                        onClick={onSubmitBuyChapter}
                        className="w-full py-[10px] rounded-full bg-gradient-linear-1 text-white text-[15px] mt-3 flex items-center justify-center"
                    >
                        <div className="w-[20px] h-[20px] mr-3">
                            <CubeIcon />
                        </div>
                        {price} で購入
                    </button>
                    <button
                        onClick={user ? onSubmitPurchase : openLogin}
                        className="w-full py-[10px] rounded-full border-2 border-purple-500 hover:bg-gray-200  text-[15px] mt-3"
                    >
                        エネキューブの追加購入
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full py-[10px] rounded-full hover:bg-gray-200 text-gray-500 text-[15px] mt-3"
                    >
                        キャンセル
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default BuyChapterModal;
