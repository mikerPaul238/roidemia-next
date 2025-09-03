'use client';

import cn from '@/utils/cn';
import React, { FC, useEffect, useRef } from 'react';
import { FaRegPaperPlane } from 'react-icons/fa';
import { VscError } from 'react-icons/vsc';
import TextareaAutosize from 'react-textarea-autosize';
import { MdKeyboardVoice } from 'react-icons/md';

interface InputProps extends React.InputHTMLAttributes<HTMLTextAreaElement> {
    error?: string;
    onSubmit?: () => void;
    isDictaphone: boolean;
}

const Input: FC<InputProps> = ({ onSubmit, value, error = '', isDictaphone, ...props }) => {
    const inputRef = useRef<any>(null);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if ((e.key === 'Enter' && e.ctrlKey) || (e.key === 'Enter' && e.metaKey)) {
            e.preventDefault();
            onSubmit?.();
        }
    };

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    return (
        <>
            <div
                className={cn('pr-8 overflow-hidden p-1 bg-white rounded-[10px]  relative flex', {
                    'border border-red-500': error.length,
                    'border border-primary': !error.length,
                })}
            >
                {/*@ts-ignore */}
                {isDictaphone ? (
                    <div
                        ref={inputRef}
                        className={cn('flex-1 outline-none p-2 text-sm cursor-blink')}
                        role="textbox"
                        tabIndex={0}
                        style={{ whiteSpace: 'pre-wrap', wordWrap: 'break-word' }}
                        contentEditable
                        suppressContentEditableWarning
                    >
                        {value ? value : <span className="text-[#aaa]">お話ししてください</span>}
                    </div>
                ) : (
                    <>
                        {/*@ts-ignore */}
                        <TextareaAutosize
                            {...props}
                            ref={inputRef}
                            className={cn('flex-1 outline-none p-2 text-sm')}
                            onKeyDown={handleKeyDown}
                            maxRows={5}
                        />
                    </>
                )}

                <button
                    onClick={onSubmit}
                    disabled={!value?.toString()?.trim() || !!error.length}
                    className={cn('absolute top-1/2 translate-y-[-50%] right-3')}
                >
                    {isDictaphone ? (
                        <MdKeyboardVoice size={20} className="text-primary" />
                    ) : (
                        <>
                            {error.length ? (
                                <VscError size={20} className="text-red-500" />
                            ) : (
                                <FaRegPaperPlane size={20} className="text-primary" />
                            )}
                        </>
                    )}
                </button>
            </div>
            {error.length > 0 && (
                <p className="text-red-500 mb-1 mt-1 text-[13px] ml-[14px] h-[18px]">{error.length > 0 ? error : ''}</p>
            )}
        </>
    );
};

export default Input;
