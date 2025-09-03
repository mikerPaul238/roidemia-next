'use client';
import React from 'react';
import { Modal } from '@mui/material';
import { uuid } from '@/utils/common';

interface Props {
    contentId: string;
    chapterId: string;
}

const KudenEmbed = ({ contentId, chapterId }: Props) => {
    return (
        <Modal open onClose={() => {}} className="flex justify-center items-center">
            <div className="bg-[#EDF0F7] w-[1000px] h-[85%] rounded-lg p-6 flex flex-col gap-y-6 outline-none relative">
                <iframe
                    className="w-full h-full"
                    src={`/e/kuden/embed/?content_id=${contentId}&chapter_id=${chapterId}&username=Kudenユーザー&uid=${uuid()}`}
                ></iframe>
            </div>
        </Modal>
    );
};

export default KudenEmbed;
