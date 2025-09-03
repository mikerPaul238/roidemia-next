import cn from '@/utils/cn';
import React, { FC } from 'react';

interface TextProps {
    children?: React.ReactNode;
    anchor?: 'left' | 'center' | 'right';
}

const Text: FC<TextProps> = ({ anchor = 'center', children }) => {
    return (
        <div className="bg-[#DBEFFA] px-5 py-4 rounded-[10px] text-sm text-black relative">
            <div
                className={cn('absolute -bottom-[6px] bg-[#DBEFFA] w-5 h-5 rotate-45 z-0', {
                    'left-5': anchor === 'left',
                    'right-5': anchor === 'right',
                    'left-1/2 -translate-x-1/2': anchor === 'center',
                })}
            ></div>
            {children}
        </div>
    );
};

export default Text;
