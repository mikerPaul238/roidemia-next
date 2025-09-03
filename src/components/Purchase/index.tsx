'use client';
import { setCube } from '@/redux/features/cubeSlice';
import PackageService from '@/services/PackageService';
import StripeService from '@/services/StripeService';
import { IPackage } from '@/types/package';
import cn from '@/utils/cn';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import CubeIcon from '../Icons/CubeIcon';
import { STRIPE_CALLBACK_URL } from '@/constants';
import { getCookie } from 'cookies-next';
import { formatNumber } from '@/utils/common';
import { useLogin } from '../Modals/LoginModal';
import { useAppSelector } from '@/redux/store';

interface PurchaseProps {
    energyCube: number;
    packages: IPackage[];
    userId: string;
}

export default function Purchase({ packages, userId, energyCube }: PurchaseProps): JSX.Element {
    const dispatch = useDispatch();
    const [items, setItems] = useState<IPackage[]>(packages);
    const [cubeCurrent, setCubeCurrent] = useState<number>(energyCube);
    const [loading, setLoading] = useState<boolean>(false);
    const { open: openLogin } = useLogin();
    const user = useAppSelector((state) => state.authReducer.user);

    useEffect(() => {
        dispatch(setCube(energyCube));
    }, [energyCube]);

    const handleCheckout = async (_package: IPackage) => {
        setLoading(true);
        if (_package.isFree) {
            await PackageService.payment({
                deviceId: userId,
                packageId: _package.id,
                platform: 'Web',
                purchaseID: _package.id,
            })
                .then(() => {
                    const newCube = Number(cubeCurrent) + Number(_package.cube) + Number(_package.cubePlus);
                    const newItems = items.filter((item) => item.id !== _package.id);
                    setCubeCurrent(newCube);
                    setItems(newItems);
                    toast.success('お支払い完了');
                })
                .finally(() => {
                    setLoading(false);
                })
                .catch(() => {
                    toast.error('エラーが発生されました。お支払いが完了できません。');
                });
        } else {
            const link = await StripeService.checkout({
                priceId: _package.stripe.priceId,
                userId: userId,
                packageId: _package.id,
                callbackUrl: getCookie(STRIPE_CALLBACK_URL) ?? window.location.href,
            }).catch(() => {
                toast.error('エラーが発生されました。お支払いが完了できません。');
            });
            window.location.assign(link as string);
        }
    };

    return (
        <div className="mb-10 mt-5 mx-5 pc:mx-0 flex justify-center relative">
            <div
                className={cn('w-full max-w-[800px]', {
                    'blur-sm': loading,
                    'pointer-events-none': loading,
                })}
            >
                <div className="bg-gradient-linear text-white p-2 rounded-[10px]">
                    <div className="flex justify-center ">
                        <div className="w-[70px] h-[70px]">
                            <CubeIcon />
                        </div>
                    </div>
                    <div className="flex justify-center mt-2">保有エネキューブ</div>
                    <div className="flex justify-center font-bold text-[24px]">{formatNumber(cubeCurrent)}</div>
                </div>
                <div className="font-bold text-white mt-5">キャンペン</div>
                {items?.map((item, index) => (
                    <div className="flex justify-between items-center py-3 border-b-[1px] border-[#EDEDED]" key={index}>
                        <div className="flex items-center text-white">
                            <div className="w-[20px] h-[20px] m-2">
                                <CubeIcon />
                            </div>
                            {formatNumber(item.cube)}
                        </div>
                        <div
                            className={cn(
                                'text-xs text-white flex items-center justify-center rounded-[15px] h-[20px] leading-[20px]',
                                {
                                    'min-w-[200px]': item.label,
                                    'bg-[#5AC539]': item.isCampaign,
                                    'bg-[#EC605A]': !item.isCampaign,
                                }
                            )}
                        >
                            {item.label}
                        </div>
                        <button
                            disabled={loading}
                            className="text-white px-5 py-1 rounded-[10px] bg-primary min-w-[130px]"
                            onClick={() => {
                                if (user) {
                                    handleCheckout(item);
                                } else {
                                    openLogin();
                                }
                            }}
                        >
                            ￥{formatNumber(item.amount)}
                        </button>
                    </div>
                ))}
            </div>
            {loading && (
                <img
                    src="/svg/spinner.svg"
                    alt=""
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
                />
            )}
        </div>
    );
}
