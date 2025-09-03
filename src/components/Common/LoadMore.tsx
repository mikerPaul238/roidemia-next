import cn from '@/utils/cn';
import React, { FC, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

interface LoadMoreProps {
    className?: string;
    isShow: boolean;
    onTrigger: () => void;
}

const LoadMore: FC<LoadMoreProps> = ({ isShow, onTrigger, className }) => {
    const { ref, inView } = useInView({
        threshold: 0,
    });

    useEffect(() => {
        if (inView) {
            onTrigger();
        }
    }, [inView]);

    if (!isShow) return null;

    return (
        <div ref={ref} className={cn('flex justify-center pb-10', className)}>
            <div className="mx-auto w-12 h-12 rounded-full animate-spin border-2 border-solid border-blue-500 border-t-transparent"></div>
        </div>
    );
};

export default LoadMore;
