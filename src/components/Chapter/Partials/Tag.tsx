import cn from '@/utils/cn';
import React, { FC } from 'react';

interface TagProps {
    tag: string;
    className?: string;
}

const Tag: FC<TagProps> = ({ tag, className }) => {
    return (
        <div className={cn('bg-[#584A4A] px-[15px] rounded-full py-[6px] flex items-center', className)}>
            <p className="text-white text-[13px] line-clamp-1">{tag}</p>
        </div>
    );
};

export default Tag;
