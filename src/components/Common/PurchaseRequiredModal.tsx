'use client';
import cn from '@/utils/cn';
import React, { FC } from 'react';
import { IoCloseSharp } from 'react-icons/io5';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@/redux/store';
import { useLogin } from '../Modals/LoginModal';
import { formatNumber } from '@/utils/common';
import { FiAlertTriangle } from 'react-icons/fi';

interface PurchaseRequiredModalProps {
    isOpen: boolean;
    onClose: () => void;
    userId: string;
    onPurchase: () => void;
    checkCreator: boolean;
    aiFee: string;
}

const PurchaseRequiredModal: FC<PurchaseRequiredModalProps> = ({
    isOpen,
    onClose,
    userId,
    onPurchase,
    checkCreator,
    aiFee,
}) => {
    const cube = useAppSelector((state) => state.cubeReducer.cube);
    const user = useAppSelector((state) => state.authReducer.user);
    const { open: openLogin } = useLogin();

    return (
        <div
            className={cn('absolute top-0 left-0 right-0 bottom-0 bg-black/20 flex items-center justify-center z-10', {
                '!hidden': !isOpen,
            })}
        >
            {aiFee === 'user' || (checkCreator && aiFee === 'creator') ? (
                <div className="w-[370px] max-w-[calc(100%-40px)] bg-white rounded-[10px] px-5 pt-8 pb-4 flex flex-col items-center relative">
                    <button onClick={onClose} className="absolute top-3 right-3 text-3xl">
                        <IoCloseSharp />
                    </button>
                    <span className="text-base pc:text-lg font-bold text-black text-center">
                        ユーザーのキューブが足りません
                    </span>
                    <FiAlertTriangle size={70} color="#EFB224" className="my-5" />
                    <div className="flex items-center gap-x-2 text-[13px]">
                        <span className="flex-1">
                            保有エネキューブ：<span className="font-bold">{formatNumber(cube)}</span>
                        </span>
                    </div>

                    <button
                        onClick={user ? onPurchase : openLogin}
                        className="w-full py-[10px] rounded-full bg-primary text-white  text-[15px] mt-3 mb-2"
                    >
                        エネキューブの追加購入
                    </button>
                </div>
            ) : (
                <div className="w-[370px] max-w-[calc(100%-40px)] bg-white rounded-[10px] px-5 pt-8 pb-4 flex flex-col items-center relative">
                    <button onClick={onClose} className="absolute top-3 right-3 text-3xl">
                        <IoCloseSharp />
                    </button>
                    <FiAlertTriangle size={70} color="#EFB224" className="my-5" />
                    <span className="text-base pc:text-lg font-bold text-black text-center">
                        クリエイターのキューブが足りません
                    </span>
                </div>
            )}
        </div>
    );
};

export default PurchaseRequiredModal;
