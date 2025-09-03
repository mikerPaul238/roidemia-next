import mdxComponents from '@/components/Markdown';
import { getSerialize } from '@/utils';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { FC, useEffect, useState } from 'react';
import { animateScroll as scroll } from 'react-scroll';
import { CiCircleCheck } from 'react-icons/ci';
import { AiFillOpenAI } from 'react-icons/ai';
import cn from '@/utils/cn';

interface CharacterModeProps {
    content?: string;
    anchor?: 'left' | 'center' | 'right';
    isUser: boolean;
    isOpenAi?: boolean;
}

const CharacterMode: FC<CharacterModeProps> = ({ content, anchor, isUser = false, isOpenAi = false }) => {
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
        <div className={cn('prose rounded-[10px] bg-[#DBEFFA] px-5 text-xs relative mx-auto w-full !max-w-[100%]', {})}>
            {markDownValue && (
                <div className="flex">
                    {/* {isOpenAi && <AiFillOpenAI className="center text-[#70A597] w-5 my-auto mr-3" size={20} />} */}
                    <div className="w-full break-words">
                        <MDXRemote {...markDownValue} components={mdxComponents} />
                    </div>
                    {isUser && <CiCircleCheck className="center text-[#00B400] w-5 my-auto" size={20} />}
                </div>
            )}
            {anchor && (
                <div
                    className={cn('absolute -bottom-[6px] bg-[#DBEFFA] w-5 h-5 rotate-45 z-0', {
                        'left-[14.66%]': anchor === 'left',
                        'right-[14%]': anchor === 'right',
                        'left-1/2 -translate-x-1/2': anchor === 'center',
                    })}
                ></div>
            )}
        </div>
    );
};

export default CharacterMode;
