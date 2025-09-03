import { Modal } from '@mui/material';
import React from 'react';
import { IoClose } from 'react-icons/io5';
import { Switch } from 'antd';
import { UNIT_PRICE_DEFAULT } from '@/constants/llmModels';

const AISettingModal = () => {
    return (
        <Modal className="flex items-center justify-center" open={false}>
            <div className="flex flex-col py-5 px-5 rounded-[20px] border border-primary bg-[#ece6ed] w-[400px]">
                <div className="flex justify-center relative">
                    <span className="text-xl font-bold text-black">AIの自動利用の設定</span>

                    <button className="absolute right-0 top-1/2 -translate-y-1/2">
                        <IoClose className="text-3xl" />
                    </button>
                </div>

                <div className="flex flex-col px-2 gap-y-6 text-[15px] text-black">
                    <span className="mt-5">
                        ONにすると、シナリオ内でAIの使用確認ポップアップを出さず自動で利用できます。毎回確認したい場合は、OFFにしてください。
                    </span>

                    <div className="flex items-center gap-x-2">
                        <span className="flex-1">全てのAIの自動利用を許可</span>
                        <Switch />
                    </div>
                </div>

                <div className="flex flex-col mt-9">
                    <span className="text-[15px] font-bold text-center block mx-auto">
                        個別にAIの自動利用を許可 <br />
                        大規模言語モデル (LLM)
                    </span>

                    <table className="mt-9 table text-[15px] text-black">
                        <thead>
                            <tr>
                                <th className="font-bold">AI モデル</th>
                                <th className="font-bold">必要エネキューブ</th>
                                <th className="font-bold">自動利用</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="h-6"></tr>
                            {Array(6)
                                .fill(0)
                                .map((_, index) => (
                                    <tr key={index}>
                                        <td className="py-[6px]">GPT-3.5 4k</td>
                                        <td className="py-[6px]">
                                            <div className="flex justify-center gap-x-1">
                                                <span>0.002</span>
                                                <img src="/img/cube-icon.png" alt="" className="w-5 object-contain" />
                                                <span>/{UNIT_PRICE_DEFAULT}</span>
                                            </div>
                                        </td>
                                        <td className="py-[6px]">
                                            <div className="flex justify-center">
                                                <Switch />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>

                    <button className="w-full py-[10px] rounded-full bg-primary text-white text-[15px] mt-9">
                        設定を保存
                    </button>
                    <span className="text-[15px] text-[#928585] mt-4 text-center">キャンセル</span>
                </div>
            </div>
        </Modal>
    );
};

export default AISettingModal;
