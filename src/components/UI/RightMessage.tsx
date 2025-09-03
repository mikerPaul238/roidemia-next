import { Message } from '@/types/message';
import cn from '@/utils/cn';
import { format } from 'date-fns';
import { FC } from 'react';

interface RightMessageProps extends Message {
    content: string;
    variant?: 'default' | 'enterprise';
}

const RightMessage: FC<RightMessageProps> = ({ content, createdAt, variant = 'default' }) => {
    return (
        <div
            className={cn(
                'flex max-w-[calc(100vw-80px)] md:max-w-[calc(100vw-130px)] lg:max-w-[calc(100%-200px)] ml-auto',
                {
                    'justify-end items-end gap-x-2': variant === 'default',
                    'flex-col-reverse gap-y-1': variant === 'enterprise',
                }
            )}
        >
            <span
                className={cn({
                    'text-black text-[10px]': variant === 'default',
                    'text-[#0C111D] text-xs': variant === 'enterprise',
                })}
            >
                {format(createdAt, 'HH:mm')}
            </span>
            <div
                className={cn('text-black', {
                    'bg-[#D1F0FF] border border-[#4FC3F7] px-5 py-3 rounded-[30px]': variant === 'default',
                    'bg-white px-4 py-6 rounded-[20px] rounded-ee-none': variant === 'enterprise',
                })}
            >
                <span className="whitespace-pre-line break-words text-black">{content}</span>
            </div>
        </div>
    );
};

export default RightMessage;
