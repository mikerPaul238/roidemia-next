import { Modal } from '@mui/material';
import React from 'react';
import { FaStar } from 'react-icons/fa';

const Feedback = () => {
    return (
        <Modal open={false} className="flex items-center justify-center">
            <div className="rounded-[20px] border border-primary py-4 px-5 bg-[#ece6ed] flex flex-col w-[330px]">
                <span className="text-center text-[15px] text-black font-bold">レビューを書く</span>
                <div className="flex gap-x-2 justify-center mt-3">
                    <FaStar className="text-white text-2xl" />
                    <FaStar className="text-white text-2xl" />
                    <FaStar className="text-white text-2xl" />
                    <FaStar className="text-white text-2xl" />
                    <FaStar className="text-white text-2xl" />
                </div>
                <span className="text-center mt-2 text-[#A59B9B] text-[10px]">星をタップして評価してください</span>

                <textarea
                    name=""
                    id=""
                    className="rounded-[5px] border border-primary px-3 py-[10px] text-[15px] outline-none bg-transparent h-[84px] mt-3"
                    placeholder="コンテンツをインポートする"
                ></textarea>

                <button className="w-full rounded-full py-[10px] bg-primary text-center text-white text-[15px] mt-5">
                    レビューを送信する
                </button>

                <span className="text-primary text-center text-[13px] mt-3">キャンセル</span>
            </div>
        </Modal>
    );
};

export default Feedback;
