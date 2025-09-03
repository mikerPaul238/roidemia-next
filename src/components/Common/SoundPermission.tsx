'use client';

import { useAppSelector } from '@/redux/store';
import cn from '@/utils/cn';
import { FC, useMemo, useState } from 'react';
import ChapterGreeting from './ChapterGreeting';
import { ChapterDetail } from '@/types/chapter';
import { useAIPricing } from '@/hooks/data';
import { Model } from '@/types/other';
import { CURRENCY_DEFAULT } from '@/constants/llmModels';
import AIPricingModal from './AIPricingModal';

interface SoundPermissionProps {
    isOpen: boolean;
    onClick: (isNewChat: boolean) => void;
    isLoading?: boolean;
    isChatted?: boolean;
    size?: 'small' | 'medium';
    chapterDetail: ChapterDetail;
    price?: number;
    userName?: string;
    type: 'default' | 'embed' | 'webview';
    AIModelId: string | null;
    status?: string;
    contentId: string;
    nickname: string;
}

const SoundPermission: FC<SoundPermissionProps> = ({
    isOpen,
    onClick,
    isLoading,
    isChatted,
    size = 'medium',
    chapterDetail,
    price,
    userName,
    type,
    AIModelId,
    status,
    contentId,
    nickname,
}) => {
    const { data: modelList = {} } = useAIPricing();
    const [pricePer, setPricePer] = useState<number>(1);
    const [isShowPricingModal, setIsShowPricingModal] = useState(false);

    const AIModel = useMemo<Model | null>(() => {
        let model = null;

        Object.values(modelList).forEach((service) => {
            service.models.forEach((m) => {
                if (m.id === AIModelId) {
                    model = m;
                }
            });
        });

        return model;
    }, [modelList, AIModelId]);

    const content = useMemo(() => {
        if (isChatted) {
            return (
                <div
                    className={cn('rounded-md py-5 px-5 flex flex-col gap-y-6', {
                        '!p-3 max-w-[100%] !gap-y-5': size === 'small',
                    })}
                >
                    <AIPricingModal isOpen={isShowPricingModal} onClose={() => setIsShowPricingModal(false)} />
                    {AIModel && type !== 'embed' && (
                        <div className="flex flex-col gap-y-1 mb-[20px]">
                            <span className="font-bold text-center mx-auto text-black">ご利用に必要なエネキューブ</span>

                            <div className="bg-[#646464] rounded-xl grid grid-cols-[30%,auto] overflow-hidden py-3 gap-y-2 gap-x-2 px-4">
                                <div className="border-r border-white text-white font-bold">シナリオ料</div>
                                <div className="text-[#55c0f9] font-bold">{price ? `${price}キューブ` : '無料'} </div>
                                <div className="border-t border-gray-50 text-white font-bold col-span-2 pt-2">
                                    AI利用料
                                </div>

                                <div className="text-white font-bold border-r border-gray-50 flex items-center">
                                    {AIModel.name}
                                </div>

                                <div className="flex flex-col gap-y-1">
                                    <div className="flex text-white items-center gap-x-2 flex-wrap">
                                        <span className="whitespace-nowrap">入力:</span>
                                        <div className="flex gap-x-2 items-center">
                                            <img src="/img/cube-icon.png" alt="" className="w-4 object-contain" />
                                            <span>
                                                {`${+(AIModel?.inputPrice ?? 0) * pricePer}${AIModel.currency ?? CURRENCY_DEFAULT} / ${pricePer}`}
                                                文字
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex text-white items-center gap-x-2 flex-wrap">
                                        <span className="whitespace-nowrap">出力:</span>
                                        <div className="flex gap-x-2 items-center">
                                            <img src="/img/cube-icon.png" alt="" className="w-4 object-contain" />
                                            <span>
                                                {`${+(AIModel?.outputPrice ?? 0) * pricePer}${AIModel.currency ?? CURRENCY_DEFAULT} / ${pricePer}`}
                                                文字
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-2 flex gap-x-3">
                                    <button
                                        onClick={() => setIsShowPricingModal(true)}
                                        className="pt-2 pb-[6px] px-3 rounded-full border border-gray-500 text-sm font-bold bg-white"
                                    >
                                        料金表
                                    </button>

                                    <div className="flex-1 grid grid-cols-2 rounded-full border border-gray-500 bg-[#424242] text-white">
                                        <button
                                            onClick={() => setPricePer(1000)}
                                            className={cn(
                                                'pt-2 pb-[6px] text-sm font-bold px-2 rounded-full transition-colors duration-75',
                                                {
                                                    'bg-white text-black border border-gray-500': pricePer === 1000,
                                                }
                                            )}
                                        >
                                            {pricePer !== 1000 ? '/' : ''}1000文字
                                            {pricePer === 1000 ? 'あたり' : ''}
                                        </button>

                                        <button
                                            onClick={() => setPricePer(1)}
                                            className={cn(
                                                'pt-2 pb-[6px] text-sm font-bold px-2 rounded-full transition-colors duration-75',
                                                {
                                                    'bg-white text-black border border-gray-500': pricePer === 1,
                                                }
                                            )}
                                        >
                                            {pricePer !== 1 ? '/' : ''}1文字{pricePer === 1 ? 'あたり' : ''}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <span
                        className={cn('text-black font-bold', {
                            '!text-md text-center': size === 'small',
                        })}
                    >
                        初回のワークの「続きから再開」か「初回からやり直す」か選択できます。
                    </span>
                    <div className="flex justify-between gap-x-5">
                        <button
                            onClick={() => onClick(true)}
                            className={cn(
                                'flex-1 flex justify-center items-center  rounded text-primary border border-primary bg-white font-bold h-10 text-sm'
                            )}
                        >
                            初回からやり直す
                        </button>
                        <button
                            onClick={() => onClick(false)}
                            className="flex-1 flex justify-center items-center h-10 rounded text-white bg-[#3E72DE] font-bold text-sm"
                        >
                            続きから再開
                        </button>
                    </div>
                </div>
            );
        }

        return (
            <ChapterGreeting
                userName={userName}
                price={price}
                chapterDetail={chapterDetail}
                onStartChat={() => onClick(true)}
                AIModelId={AIModelId}
                type={type}
                status={status}
                contentId={contentId}
                nickname={nickname}
            />
        );
    }, [isChatted, chapterDetail, size, price, userName, type, AIModel, isShowPricingModal, pricePer]);

    if (!isOpen) return null;
    if (content) {
        return (
            <div className="h-[100dvh] flex flex-col gap-4 justify-center items-center bg-white flex-1 relative">
                {isLoading ? <img src="/svg/spinner.svg" alt="" /> : content}
            </div>
        );
    }
};

export default SoundPermission;
