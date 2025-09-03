'use client';

import ContentService from '@/services/ContentService';
import { Message } from '@/types/message';
import { EneColorQuestion } from '@/types/other';
import { Button, Slider } from 'antd';
import { isEmpty } from 'lodash';
import { Dispatch, FC, SetStateAction, useEffect, useState } from 'react';

interface EneColorBlockProps {
    onSendAnswer: (answer: number) => void;
    isOpen: boolean;
}

const EneColorBlock: FC<EneColorBlockProps> = ({ onSendAnswer, isOpen }) => {
    const [answerValue, setAnswerValue] = useState<number>(0);

    const handleSendAnswer = () => {
        onSendAnswer(answerValue);
        setAnswerValue(0);
    };

    if (!isOpen) return null;

    return (
        <div className="pc:px-10 gap-y-2 pb-4">
            <div className="flex items-center gap-x-4 ">
                <span>NO</span>
                <Slider value={answerValue} onChange={setAnswerValue} className="flex-1" min={-100} max={100} />
                <span>YES</span>
            </div>

            <div className="flex justify-center">
                <Button type="primary" className="w-full pc:w-auto" onClick={handleSendAnswer}>
                    送信
                </Button>
            </div>
        </div>
    );
};

export default EneColorBlock;
