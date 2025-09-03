'use client';
import { LazyImage } from '@/components/UI';
import { Block } from '@/types/block';
import Link from 'next/link';
import { FC } from 'react';
import { MdClose } from 'react-icons/md';

interface PopupProps {
    isOpen: boolean;
    onClose: () => void;
    block: Block;
}

const PopupBlock: FC<PopupProps> = ({ block, isOpen, onClose }) => {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="sticky bottom-0 top-0 flex items-center justify-center z-[2]">
            <div className="outline-none p-4 rounded-lg flex flex-col bg-white gap-y-5 relative max-w-[calc(100%-20px)] w-full">
                <MdClose onClick={onClose} className="absolute right-4 cursor-pointer" />
                <span className="text-black text-lg font-bold text-center">{block?.data?.bannerTitle}</span>
                {block?.data?.url && (
                    <div className="max-w-full max-h-[500px] rounded-lg overflow-hidden">
                        <LazyImage
                            alt=""
                            imgClassName="!object-contain"
                            inclSkeleton={true}
                            src={block?.data?.url}
                            width={500}
                        />
                    </div>
                )}

                <div className="text-center">{block?.data?.bannerDescription}</div>

                <Link
                    href={block?.data?.bannerLink ?? '#'}
                    target="_blank"
                    className="mx-auto px-5 py-3 rounded-md bg-[#8E7BCB] text-white text-sm"
                >
                    {block?.data?.buttonTitle || `Ok`}
                </Link>
            </div>
        </div>
    );
};

export default PopupBlock;
