'use client';
import cn from '@/utils/cn';
import { FC } from 'react';

interface Props {
    className?: string;
}

const FeaturedUsers: FC<Props> = ({ className }) => {
    return (
        <div
            className={cn(
                'flex-col py-6 px-4 w-[300px] border-l-[1px] border-[#EFEFEF] gap-y-4 fixed top-16 right-0 h-[calc(100%-64px)] overflow-hidden overflow-y-auto lg:flex hidden',
                className
            )}
        >
            <span className="text-[#222222] font-bold">注目のユーザー</span>
            <div className="flex flex-col gap-y-3">
                {Array(9)
                    .fill(0)
                    .map((_, index) => (
                        <button key={index} className="flex items-center gap-x-2">
                            <img src="https://placehold.co/33" className="w-[34px] h-[34px] rounded-full" alt="" />
                            <div className="flex-1 flex flex-col gap-y-[2px] items-start">
                                <span className="text-black font-bold">damu</span>
                                <span className="text-xs font-bold text-[#868686]">東京</span>
                            </div>
                            <span className="text-primary text-xs font-bold">フォロー</span>
                        </button>
                    ))}
            </div>
        </div>
    );
};

export default FeaturedUsers;
