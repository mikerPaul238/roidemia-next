'use client';

import { Button } from '@mui/material';
import { FC, useMemo } from 'react';

interface SoundPermissionProps {
    isOpen: boolean;
    onClick: (isNewChat: boolean) => void;
    isLoading?: boolean;
    isChatted?: boolean;
}

const SoundPermission: FC<SoundPermissionProps> = ({ isOpen, onClick, isLoading, isChatted }) => {
    const content = useMemo(
        () =>
            !isChatted ? (
                <Button
                    onClick={() => onClick(true)}
                    variant="contained"
                    size="large"
                    className="!bg-[#CC5218] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    コーチングを始める
                </Button>
            ) : (
                <div className="bg-[#ecf0f8] rounded-md py-5 px-5 flex flex-col gap-y-6">
                    <span className="text-black text-2xl font-bold whitespace-nowrap">
                        コーチングを途中から再開しますか？
                    </span>
                    <span className="text-sm whitespace-nowrap">
                        「最初から始める」を選択すると、会話履歴がリセットされます。
                    </span>
                    <div className="flex justify-between gap-x-5">
                        <button
                            onClick={() => onClick(true)}
                            className="flex-1 flex justify-center items-center h-10 rounded text-white bg-[#1f2a44] font-bold text-sm "
                        >
                            最初から始める
                        </button>
                        <button
                            onClick={() => onClick(false)}
                            className="flex-1 flex justify-center items-center h-10 rounded text-white bg-[#cb521b] font-bold text-sm"
                        >
                            途中から再開する
                        </button>
                    </div>
                </div>
            ),
        [isChatted]
    );

    return (
        <>
            {isOpen && (
                <div className="h-[100dvh] flex flex-col gap-4 justify-center items-center bg-[#ecf0f8]">
                    {isLoading ? <img src="/svg/spinner.svg" alt="" /> : content}
                </div>
            )}
        </>
    );
};

export default SoundPermission;
