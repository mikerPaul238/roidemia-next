'use client';
import { Button, Modal } from '@mui/material';
import Link from 'next/link';
import { FC, useRef } from 'react';

interface EneColorNotificationProps {
    isOpen: boolean;
    onClose?: () => void;
}

const EneColorNotification: FC<EneColorNotificationProps> = ({ isOpen, onClose }) => {
    const wrapperRef = useRef<HTMLDivElement>(null);

    const handleClose = () => {
        if (onClose) {
            onClose();
        } else {
            wrapperRef.current?.classList?.add('animate-x-shaking');
            setTimeout(() => {
                wrapperRef.current?.classList?.remove('animate-x-shaking');
            }, 300);
        }
    };

    return (
        <Modal open={isOpen} onClose={handleClose} className="flex items-center justify-center">
            <div className="px-10 outline-none">
                <div
                    ref={wrapperRef}
                    className="flex flex-col p-5 rounded-lg border border-primary max-w-[380px] gap-y-5 bg-white"
                >
                    <img src="/img/enecolor-placeholder.jpg" className="w-full px-10 object-contain" alt="" />
                    <span className="font-bold">
                        このチャプターを閲覧するには、エネカラー診断が必要になります。先にエネカラー診断を行なってください。
                    </span>

                    <Link href={'/enecolor'}>
                        <Button variant="contained" className="w-full">
                            すぐ診断する
                        </Button>
                    </Link>

                    {onClose && (
                        <Button onClick={onClose} variant="text" className="hover:!bg-transparent">
                            後で診断する
                        </Button>
                    )}
                </div>
            </div>
        </Modal>
    );
};

export default EneColorNotification;
