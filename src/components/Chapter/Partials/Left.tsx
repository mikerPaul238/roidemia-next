import { LazyImage } from '@/components/UI';
import { CharacterBlock } from '@/types/character';
import { getSerialize } from '@/utils';
import React, { FC, MouseEvent, useEffect, useState } from 'react';
import { animateScroll as scroll } from 'react-scroll';
import { MDXRemoteSerializeResult, MDXRemote } from 'next-mdx-remote';
import mdxComponents from '@/components/Markdown';
import { IoMdVolumeHigh } from 'react-icons/io';
import { useAudioSettingModal } from '@/components/Common/AudioSettingModal';
import cn from '@/utils/cn';

interface LeftProps {
    content: string;
    character?: CharacterBlock;
}

const Left: FC<LeftProps> = ({ character, content }) => {
    const [markDownValue, setMarkDownValue] =
        useState<MDXRemoteSerializeResult<Record<string, unknown>, Record<string, unknown>>>();

    const { open } = useAudioSettingModal();

    const handleOpenAudioSettingModal = (e: any) => {
        e.stopPropagation();
        if (character) {
            open(character);
        }
    };

    useEffect(() => {
        (async () => {
            if (!content) return;
            const mdxValue = await getSerialize({ mdValue: content });
            setMarkDownValue(mdxValue);
            scroll.scrollToBottom();
        })();
    }, [content]);

    useEffect(() => {
        scroll.scrollToBottom();
    }, [markDownValue]);

    return (
        <div className="flex">
            {character && (
                <div className="">
                    <div className={cn('h-[40px] w-[40px] center overflow-hidden rounded-full mt-1 relative')}>
                        <LazyImage alt="" inclSkeleton={true} src={character?.avatar} />

                        <button
                            onClick={handleOpenAudioSettingModal}
                            className="top-0 left-0 right-0 bottom-0 bg-[rgba(255,255,255,0.39)] absolute flex items-center justify-center opacity-0 hover:opacity-100 transition-all duration-75"
                        >
                            <IoMdVolumeHigh className="text-lg" />
                        </button>
                    </div>
                </div>
            )}

            <div className={cn('flex-1')}>
                <div
                    className={cn(
                        'ml-4 px-6 bg-white prose text-xs rounded-[10px] border border-[#DBEFFA] max-w-[calc(100vw-145px)] pc:max-w-[min(calc(100%-40px),350px)] py-3 leading-snug w-max'
                    )}
                >
                    {markDownValue && <MDXRemote {...markDownValue} components={mdxComponents} />}
                </div>
            </div>
        </div>
    );
};

export default Left;
