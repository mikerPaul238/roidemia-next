'use client';
import { PC_SCREEN_SIZE } from '@/constants/screen';
import cn from '@/utils/cn';
import { Popover } from 'antd';
import { FC } from 'react';
import { IoSend } from 'react-icons/io5';
import TextareaAutosize from 'react-textarea-autosize';
import { useWindowSize } from 'usehooks-ts';

interface ChatInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: string;
    onSubmit?: () => void;
    borderColor?: string;
    variant?: 'default' | 'enterprise';
}

const content = (
    <div className="flex flex-col">
        <p>Ctrl + Enter</p>
        <p>⌘ + Enter</p>
    </div>
);

const ChatInput: FC<ChatInputProps> = ({
    error = '',
    className,
    onSubmit,
    borderColor,
    variant = 'default',
    disabled,
    ...props
}) => {
    const { width = 0 } = useWindowSize();
    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if ((e.key === 'Enter' && e.ctrlKey) || (e.key === 'Enter' && e.metaKey)) {
            e.preventDefault();
            onSubmit?.();
        }
    };

    return (
        <div className="flex flex-col">
            {error.length > 0 && (
                <p className="text-red-500 mb-1 text-[14px] ml-[14px] h-[18px]">{error.length > 0 ? error : ''}</p>
            )}
            <div
                className={cn('flex overflow-hidden rounded-xl border items-center gap-x-4 bg-white relative', {
                    ' border-red-500 border': error.length,
                    ' border-blue-700 border': variant === 'default',
                    ' border-[#D7DAE0] border': variant === 'enterprise',
                    '!cursor-not-allowed select-none border !border-[#7c7c7c]': disabled,
                })}
            >
                {/* @ts-ignore */}
                <TextareaAutosize
                    {...props}
                    className={cn('flex-1 outline-none', {
                        'py-3 pl-4 pr-11': variant === 'default',
                        'py-4 pl-4 pr-[108px]': variant === 'enterprise',
                    })}
                    onKeyDown={handleKeyDown}
                    maxRows={5}
                />
                {variant === 'default' && (
                    <button
                        disabled={disabled}
                        className="top-[50%] translate-y-[-50%] absolute right-4 disabled:cursor-not-allowed"
                        onClick={onSubmit}
                    >
                        <IoSend color={disabled ? '#7c7c7c' : '#1976d2'} className={cn('text-xl')} />
                    </button>
                )}
                {variant === 'enterprise' && (
                    <Popover content={width <= PC_SCREEN_SIZE ? null : content} title="">
                        <button
                            disabled={!!error.length || disabled}
                            className={cn(
                                'cursor-pointer top-[50%] translate-y-[-50%] absolute right-4 h-10 bg-[#CC5218] px-6 rounded disabled:bg-[#7c7c7c] disabled:cursor-not-allowed',
                                {
                                    'opacity-35': error.length,
                                }
                            )}
                            onClick={onSubmit}
                        >
                            <span className="text-white font-bold text-sm">送信</span>
                        </button>
                    </Popover>
                )}
            </div>
        </div>
    );
};

export default ChatInput;
