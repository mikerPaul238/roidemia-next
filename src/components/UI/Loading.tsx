'use client';

import cn from '@/utils/cn';

const Loading = ({ className = '' }) => {
    return <img className={cn('h-5', className)} src="/svg/loading.svg" alt="Loading icon" />;
};

export default Loading;
