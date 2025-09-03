import { COOKIE_XROID_USERNAME_KEY, STRIPE_CALLBACK_URL } from '@/constants';
import { NO_IMAGE } from '@/constants/placeholder';
import { useAIPricing } from '@/hooks/data';
import { useAppSelector } from '@/redux/store';
import { Chapter, ChapterDetail } from '@/types/chapter';
import cn from '@/utils/cn';
import { Input } from 'antd';
import { getCookie, setCookie } from 'cookies-next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FC, useMemo, useState } from 'react';
import { LazyImage } from '../UI';
import AIPricingModal from './AIPricingModal';
import { Model } from '@/types/other';
import { CURRENCY_DEFAULT, UNIT_PRICE_DEFAULT } from '@/constants/llmModels';
import BuyChapterModal from '../Content/Partials/ModelBuyChapter';
import toast from 'react-hot-toast';
import PurchaseService from '@/services/PurchaseService';
import { useDispatch } from 'react-redux';
import { setCube } from '@/redux/features/cubeSlice';
import { MdOutlineClear } from 'react-icons/md';
import Link from 'next/link';

interface ChapterGreetingProps {
    chapterDetail: ChapterDetail;
    onStartChat: () => void;
    price?: number;
    userName?: string;
    type: 'default' | 'embed' | 'webview';
    AIModelId: string | null;
    status?: string;
    contentId: string;
    nickname: string;
}

const ChapterGreeting: FC<ChapterGreetingProps> = ({
    chapterDetail,
    onStartChat,
    price,
    userName,
    type,
    AIModelId,
    status,
    contentId,
    nickname,
}) => {
    const dispatch = useDispatch();
    const user = useAppSelector((state) => state.authReducer.user);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();
    const cube = useAppSelector((state) => state.cubeReducer.cube);
    const { data: modelList = {} } = useAIPricing();
    const [pricePer, setPricePer] = useState<number>(1);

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

    const [isShowPricingModal, setIsShowPricingModal] = useState(false);
    const [userNameCookie, setUserNameCookie] = useState(getCookie(COOKIE_XROID_USERNAME_KEY) ?? '');

    const handleUpdateUserName = (userName: string) => {
        setUserNameCookie(userName);
        setCookie(COOKIE_XROID_USERNAME_KEY, userName);

        const newSearchParams = new URLSearchParams(searchParams);

        newSearchParams.set('username', encodeURI(userName));

        router.replace(`${pathname}?${newSearchParams.toString()}`);
    };
    const [openModel, setOpenModel] = useState<boolean>(false);

    const handleBuyChapter = async () => {
        if (status == 'payment') {
            if (chapterDetail.creator.id == user?.uid) {
                onStartChat();
            } else setOpenModel(true);
        } else {
            onStartChat();
        }
    };

    const fetchBuyChapter = async () => {
        if (cube >= price!) {
            await PurchaseService.buyChapter(user?.uid!, chapterDetail.chapter.id, price!)
                .then((result) => {
                    toast.success('お支払い完了');
                    dispatch(setCube(result || 0));
                    setOpenModel(false);
                    onStartChat();
                    router.refresh();
                })
                .catch(() => {
                    toast.error('エラーが発生されました。お支払いが完了できません。');
                });
        } else {
            toast.error('この章を購入するにはブロックが足りません。');
        }
    };
    const purchase = () => {
        const previousUrl = window.location.href;
        setCookie(STRIPE_CALLBACK_URL, previousUrl);
        router.push('/purchase');
    };

    return (
        <>
            <AIPricingModal isOpen={isShowPricingModal} onClose={() => setIsShowPricingModal(false)} />
            <div className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden overflow-y-auto bg-[#424242]">
                <div className="w-full max-w-[460px] flex flex-col px-4 py-2 gap-y-3 mx-auto">
                    {type !== 'embed' ? (
                        <Link href={`/u/${nickname}/c/${contentId}`} className="ml-auto text-3xl text-white">
                            <MdOutlineClear />
                        </Link>
                    ) : (
                        <div className="h-[10px]"></div>
                    )}

                    <div className="flex gap-x-4">
                        <div className="w-[150px] h-[150px] rounded-lg overflow-hidden">
                            <LazyImage src={chapterDetail?.chapter?.thumbnail || NO_IMAGE} width={150} />
                        </div>

                        <div className="flex-1 flex flex-col gap-y-2">
                            <span className="text-[#55c0f9] font-bold text-xl mt-2">
                                {chapterDetail?.chapter?.title}
                            </span>
                            {chapterDetail?.chapter?.description && (
                                <span className="text-white text-xs">{chapterDetail?.chapter?.description}</span>
                            )}
                        </div>
                    </div>

                    {AIModel && type !== 'embed' && (
                        <div className="flex flex-col gap-y-1">
                            <span className="font-bold text-center mx-auto text-white">ご利用に必要なエネキューブ</span>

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

                    <div className="flex flex-col gap-y-[6px]">
                        <span className="text-[#55c0f9] font-bold text-center mx-auto">AIに呼ばれたい自分の名前</span>

                        <input
                            type="text"
                            className="border border-[#55c0f9] rounded-lg px-5 py-2 bg-[#646464] outline-none mx-10 text-center text-white font-medium"
                            placeholder="未入力はユーザーアカウント名"
                            disabled={!!user}
                            value={user ? user?.displayName ?? userName : userNameCookie}
                            onChange={(e) => handleUpdateUserName(e.target.value)}
                        />
                    </div>

                    <span className="text-center mx-10 text-xs text-gray-400">
                        ＊利用開始をもって以下の注意事項への同意となります。
                        AIとの対話は記録されません。AI自身の学習にも使われません。
                        AIの回答は必ずしも正しいとは限りません。正確な情報は 確認するようにしてください。
                    </span>

                    <button
                        onClick={handleBuyChapter}
                        className="mt-2 px-4 py-3 rounded-2xl border border-white text-white bg-[#55c0f9] mx-auto text-lg font-bold"
                    >
                        AIと対話スタート
                    </button>
                </div>
            </div>
            <BuyChapterModal
                isOpen={openModel}
                onClose={() => setOpenModel(false)}
                onBuyChapter={fetchBuyChapter}
                onPurchase={purchase}
                chapter={chapterDetail.chapter}
                price={price}
            />
        </>
    );
};

export default ChapterGreeting;
