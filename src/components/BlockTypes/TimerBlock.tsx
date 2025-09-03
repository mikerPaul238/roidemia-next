import { Block, TimerBlockType } from '@/types/block';
import { useState, useEffect, FC, useMemo } from 'react';

interface TimerBlockProps {
    content: TimerBlockType;
    onEnded: () => void;
    activeBlockId: string;
    block: Block;
}
const TimerBlock: FC<TimerBlockProps> = ({ content, onEnded, activeBlockId, block }) => {
    const duration = useMemo(
        () =>
            (Number(content.groupsHourStructure?.userInput) || 0) * 3600 +
            (Number(content.groupsMinuteStructure?.userInput) || 0) * 60 +
            (Number(content.groupsSecondStructure?.userInput) || 0),
        [content]
    );
    const [timeLeft, setTimeLeft] = useState(duration);
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const progress = (timeLeft / duration) * circumference;

    useEffect(() => {
        if (activeBlockId !== block?.id) return;
        if (timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            onEnded();
        }
    }, [timeLeft, activeBlockId]);
    const formatTime = (time: number) => {
        const hours = Math.floor(time / 3600);
        const minutes = Math.floor((time % 3600) / 60);
        const secs = time % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <svg width="200" height="200">
                {/* <circle stroke="lightgray" fill="transparent" strokeWidth="20" r={radius} cx="100" cy="100" /> */}
                <circle
                    stroke={content.color}
                    fill="transparent"
                    strokeWidth="20"
                    r={radius}
                    cx="100"
                    cy="100"
                    strokeDasharray={circumference}
                    strokeDashoffset={content.countType == 'countDown' ? circumference - progress : progress}
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
            </svg>
            <div style={{ position: 'absolute', fontSize: '24px' }}>
                {formatTime(content.countType == 'countDown' ? timeLeft : duration - timeLeft)}
            </div>
        </div>
    );
};
export default TimerBlock;
