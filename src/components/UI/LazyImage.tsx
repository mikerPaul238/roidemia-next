import cn from '@/utils/cn';
import ImageNext from 'next/image';
import { FC, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface LazyImageProps {
    src?: string;
    alt?: string;
    inclSkeleton?: boolean;
    colorRaw?: string;
    imgClassName?: string;
    width?: number;
    height?: number;
}

const LazyImage: FC<LazyImageProps> = (props) => {
    const { src = '', alt = '', inclSkeleton = true, colorRaw = '', imgClassName, width = 40, height = 40 } = props;
    const [isLoading, setLoading] = useState<boolean>(true);
    const [mounted, setMounted] = useState<boolean>(false);

    const { ref, inView } = useInView({ threshold: 0, triggerOnce: true });

    useEffect(() => {
        if (inView && !mounted) {
            setMounted(true);
        }
    }, [inView]);

    useEffect(() => {
        if (mounted && src) {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                setLoading(false);
            };
        }
    }, [src, mounted]);

    return (
        <div ref={ref} className={'h-full w-full relative'}>
            <div style={{ display: !isLoading ? 'none' : '' }}>
                {inclSkeleton ? (
                    <Skeleton height={500} width={width} className="translate-y-[-10px]" duration={0.5} />
                ) : (
                    <div
                        style={{ backgroundColor: colorRaw ? colorRaw : undefined }}
                        className={'absolute top-0 right-0 left-0 bottom-0 opacity-25'}
                    ></div>
                )}
            </div>
            <ImageNext
                src={mounted ? src : ''}
                alt={alt}
                style={{
                    display: isLoading ? 'none' : '',
                }}
                width={width}
                height={height}
                className={cn('w-full h-full object-cover transition-all', imgClassName)}
            />
        </div>
    );
};

export default LazyImage;
