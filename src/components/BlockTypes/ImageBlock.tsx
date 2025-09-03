import React, { FC, useEffect } from 'react';
import { LazyImage } from '../UI';
import { Block } from '@/types/block';

interface ImageBlockProps {
    block: Block;
    onEnded: () => void;
    activeBlockId: string;
}

const ImageBlock: FC<ImageBlockProps> = ({ block, onEnded, activeBlockId }) => {
    const { delay, url } = block?.data ?? {};

    useEffect(() => {
        if (activeBlockId !== block?.id) return;

        const timer = setTimeout(() => {
            onEnded();
        }, delay * 1000);
        return () => clearTimeout(timer);
    }, [delay, activeBlockId]);

    return (
        <div className="overflow-hidden w-fit flex justify-center max-h-[70vh] mx-auto">
            <LazyImage src={url} width={370} imgClassName="!object-contain" />
        </div>
    );
};

export default ImageBlock;
