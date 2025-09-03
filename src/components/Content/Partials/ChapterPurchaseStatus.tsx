import { purchaseStatus } from '@/constants/purchaseStatus';
import React, { FC } from 'react';
import Image from 'next/image';

interface ChapterPurchaseStatusProps {
    status: string;
    cube?: number;
}

const ChapterPurchaseStatus: FC<ChapterPurchaseStatusProps> = ({ status, cube }) => {
    const getChapterPurchaseStatus = (status: string) => {
        switch (status) {
            case 'paid':
                return purchaseStatus.paid;
            case 'readFreeDay':
                return purchaseStatus.readFreeDay;
            case 'freeDay':
                return purchaseStatus.freeDay;
            case 'payment':
                return purchaseStatus.payment;
            case 'freeDayDisabled':
                return purchaseStatus.freeDayDisable;
            default:
                return '';
        }
    };

    return (
        <>
            {status == 'free' ? (
                <span className="text-[#CC0100] text-[11px]">無料</span>
            ) : (
                <span className="flex text-white items-center">
                    {status == 'payment' && <span className="text-[13px] mr-1"> {cube}</span>}
                    <Image width={25} height={25} src={getChapterPurchaseStatus(status)} alt="" />
                </span>
            )}
        </>
    );
};

export default ChapterPurchaseStatus;
