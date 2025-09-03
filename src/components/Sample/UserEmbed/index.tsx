'use client';
import React from 'react';
import { Modal } from '@mui/material';
import { uuid } from '@/utils/common';

interface Props {
    contentId: string;
    chapterId: string;
    token: string;
    nickname: string;
    width?: number;
    height?: number;
    username?: string;
}

const UserEmbed = ({ contentId, chapterId, token, nickname, width, height, username }: Props) => {
    return (
        <Modal open onClose={() => {}} className="flex justify-center items-center">
            <div
                className="bg-[#EDF0F7]  rounded-lg p-6 flex flex-col gap-y-6 outline-none relative"
                style={{ width: Number(width) || '100%', height: Number(height) || '100%' }}
            >
                <iframe
                    className="w-full h-full"
                    title="User Embed"
                    src={`/u/${nickname}/embed?content_id=${contentId}&chapter_id=${chapterId}&uid=${uuid()}&token=${token}&username=${username}&is_preview=true`}
                ></iframe>
            </div>
        </Modal>
    );
};

export default UserEmbed;
