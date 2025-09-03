import React, { useState, useEffect } from 'react';

type Props = {
    duration: number;
    onEnded: () => void;
};

const TimerTriggerBlock = ({ duration, onEnded }: Props) => {
    const [timeLeft, setTimeLeft] = useState(duration);
    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                const newTime = prev - 1;
                if (newTime <= 0) {
                    clearInterval(interval);
                    onEnded();
                    return 0;
                }
                return newTime;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [duration, onEnded]);

    return <></>;
};

export default TimerTriggerBlock;
