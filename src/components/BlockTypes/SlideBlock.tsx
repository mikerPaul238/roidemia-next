import React, { FC, useEffect, useState } from 'react';
import { LazyImage } from '../UI';
import { Block } from '@/types/block';
import ThumbnailService from '@/services/ThumbnailService';

interface SlideBlockProps {
    block: Block;
    onEnded: () => void;
    activeBlockId: string;
    storages?: any;
    username?: string;
}

const SlideBlock: FC<SlideBlockProps> = ({ block, onEnded, activeBlockId, storages, username }) => {
    const [url, setUrl] = useState('');

    useEffect(() => {
        if (url) {
            if (activeBlockId !== block?.id) return;
            const timer = setTimeout(() => {
                onEnded();
            }, block.delayTime! * 1000);
            return () => clearTimeout(timer);
        }
    }, [url, activeBlockId]);

    useEffect(() => {
        var dataInput = storages.map((e: any) => ({
            value: e.value,
            key_replace: e.fieldPath,
        }));

        dataInput.push({
            value: username,
            key_replace: '{name}',
        });

        var googleSlideInput = {
            slide_id: block.data!.slideId,
            data_input: dataInput,
        };
        ThumbnailService.apInputDataGoogleSlide(googleSlideInput)
            .then((response) => {
                ThumbnailService.getThumbnail(response.response.presentationId, block.data!.pageObjectId, false)
                    .then((result) => {
                        setUrl(result.slides.pageThumbnail.contentUrl);
                    })
                    .catch((e) => onEnded());
            })
            .catch((e) => onEnded());
    }, [block]);
    return (
        <div className="overflow-hidden w-fit flex justify-center max-h-[70vh] mx-auto">
            <LazyImage src={url} width={370} height={70} imgClassName="!object-contain" />
        </div>
    );
};

export default SlideBlock;
