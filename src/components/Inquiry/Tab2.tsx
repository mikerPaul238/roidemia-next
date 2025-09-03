'use client';
import { getInquiryType } from '@/constants/inquiry';
import { TAB_KEYS } from '@/constants/tabs';
import InquiryService from '@/services/InquiryService';
import { InquiryForm } from '@/types/inquery';
import { memo, useState } from 'react';
import toast from 'react-hot-toast';

interface Props {
    inquiry: InquiryForm;
    onChangeTab: (value: number) => void;
}

const Tab2 = ({ inquiry, onChangeTab }: Props) => {
    const [isDisable, setIsDisable] = useState<boolean>(false);

    const onSubmit = async () => {
        setIsDisable(true);

        await InquiryService.inquiry({
            familyName: inquiry.familyName!,
            givenName: inquiry.givenName!,
            email: inquiry.email!,
            type: Number(inquiry.type),
            reasons: inquiry.reasons,
        })
            .then(() => {
                onChangeTab(TAB_KEYS.TAB_2);
            })
            .catch(() => {
                toast.error('システムエラーが発生しました。');
            })
            .finally(() => {
                setIsDisable(false);
            });
    };

    return (
        <div className="bg-white p-8 shadow-md rounded-md max-w-[calc(100%-40px)] w-[530px] mx-auto flex flex-col justify-between">
            <div className="flex flex-col gap-y-[30px]">
                <div className="flex flex-col gap-[10px]">
                    <span className="text-[13px] font-bold text-[#1F4199]">お名前</span>
                    <span className="text-[#212123] text-[13px]">
                        {inquiry?.familyName}
                        {inquiry?.givenName}
                    </span>
                </div>

                <div className="flex flex-col gap-[10px]">
                    <span className="text-[13px] font-bold text-[#1F4199]">メールアドレス</span>
                    <span className="text-[#212123] text-[13px]">{inquiry.email}</span>
                </div>

                <div className="flex flex-col gap-[15px]">
                    <span className="text-[#1F4199] text-[12px] font-bold">問い合わせ種別</span>
                    <span className="text-[#212123] text-[12px]">{getInquiryType(inquiry.type)}</span>
                </div>

                <div className="flex flex-col gap-[15px]">
                    <span className="text-[#1F4199] text-[12px] font-bold">問い合わせ内容</span>
                    {inquiry.reasons && (
                        <span
                            className="text-[#212123] text-[12px]"
                            dangerouslySetInnerHTML={{
                                __html: inquiry.reasons.replaceAll('\n', '<br/>'),
                            }}
                        ></span>
                    )}
                </div>
            </div>

            {/* Confirm button */}
            <div className="flex justify-center gap-5 mt-[20px]">
                <button
                    onClick={() => onSubmit()}
                    disabled={isDisable}
                    className="bg-[#0A6AC2] py-2 px-5 rounded-full text-white text-[13px]"
                >
                    送信する
                </button>
            </div>
        </div>
    );
};

export default memo(Tab2);
