'use client';

import { MDXRemoteSerializeResult, MDXRemote } from 'next-mdx-remote';
import { Message } from '@/types/message';
import { format } from 'date-fns';
import { FC, useEffect, useState } from 'react';
import LazyImage from './LazyImage';
import { getSerialize } from '@/utils';
import mdxComponents from '@/components/Markdown';
import { animateScroll as scroll } from 'react-scroll';
import cn from '@/utils/cn';
interface LeftMessageProps extends Message {
    content: string;
    variant?: 'default' | 'enterprise';
    avatar?: string;
}

const LeftMessage: FC<LeftMessageProps> = ({ content, createdAt, character, variant = 'default', avatar }) => {
    const [markDownValue, setMarkDownValue] =
        useState<MDXRemoteSerializeResult<Record<string, unknown>, Record<string, unknown>>>();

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
            <div className="flex flex-1">
                {(character || avatar) && (
                    <div className="">
                        <div
                            className={cn('h-10 w-10 overflow-hidden', {
                                'rounded-full mt-1': variant === 'default',
                                rounded: variant === 'enterprise',
                            })}
                        >
                            <LazyImage alt="" inclSkeleton={true} src={character?.avatar || avatar} />
                        </div>
                    </div>
                )}
                <div
                    className={cn('flex', {
                        'flex-col gap-y-1': variant === 'enterprise',
                    })}
                >
                    <div
                        className={cn(
                            'ml-4 px-6 py-5 max-w-[calc(100vw-145px)] md:max-w-[calc(100vw-180px)] lg:max-w-[calc(100vw-280px)]  w-fit prose',
                            {
                                'bg-[#e9f6fe] text-black border border-[#d5d5d5] rounded-[30px]': variant === 'default',
                                'bg-[#CB5219] rounded-[20px] rounded-ss-none prose-invert prose-pre:bg-[#282936] prose-a:!text-white prose-a:!underline prose-ol:marker:text-white prose-li:text-white prose-li:marker:text-white prose-p:text-white':
                                    variant === 'enterprise',
                            }
                        )}
                    >
                        {/* <span className="whitespace-pre-line break-all leading-snug">{content}</span> */}
                        {markDownValue && <MDXRemote {...markDownValue} components={mdxComponents} />}
                    </div>
                    <div className="flex items-end ">
                        <span
                            className={cn({
                                'text-black text-[10px] ml-2': variant === 'default',
                                'text-[#0C111D] text-xs ml-4': variant === 'enterprise',
                            })}
                        >
                            {format(createdAt, 'HH:mm')}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeftMessage;
