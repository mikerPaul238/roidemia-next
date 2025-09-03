import React, { useState, useEffect } from 'react';

type Props = {
    delay: number;
    onEnded: () => void;
};

const DelayBlock = ({ delay, onEnded }: Props) => {
    const [remainingTime, setRemainingTime] = useState(delay);

    useEffect(() => {
        const interval = setInterval(() => {
            setRemainingTime((prev) => {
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
    }, [delay, onEnded]);

    return (
        <div className="delay-block">
            <span>{remainingTime}秒</span>
        </div>
    );
};

export default DelayBlock;
