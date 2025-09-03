import { COLOR_64_NAMES } from '@/constants/enecolor';
import { EneColorQuestion, EneColorResult } from '@/types/other';
import { cloneDeep } from 'lodash';

export const calculateScore = (answers: number[], eneColorQuestions: EneColorQuestion[] = []) => {
    const questionView = [
        null,
        null,
        null,
        ...eneColorQuestions.map((question, index) => ({
            ...question,
            answer: answers[index],
        })),
    ];

    const dataScore = new Array(64).fill(0);

    for (let i = 0; i < 64; i++) {
        const index = questionView?.findIndex((item) => item?.area === COLOR_64_NAMES[i]);

        if (index !== -1) {
            let answer = questionView[index]?.answer || 0;

            if (answer === 100) {
                let x = answer * 1.2 + 100;
                dataScore[i] = x * x;
            } else {
                let s = answer + 100;
                dataScore[i] = s * s;
            }
        } else {
            dataScore[i] = 0;
        }
    }

    return dataScore;
};

const eneColorResultOrder = [
    'RCS',
    'ROS',
    'ROG',
    'RCG',
    'BCS',
    'BOS',
    'BOG',
    'BCG',
    'GCS',
    'GOS',
    'GOG',
    'GCG',
    'YCS',
    'YOS',
    'YOG',
    'YCG',
];

const eneColor4ResultOrder = ['R', 'B', 'G', 'Y'];

export const convertEneColorResult = (dataScore: EneColorResult[]): number[] & { length: 16 } => {
    const result = cloneDeep(eneColorResultOrder) as string[] | (number[] & { length: 16 });

    dataScore.forEach((item) => {
        const index = result.findIndex((i) => i === item.area);
        result[index] = item.score;
    });

    return result as number[] & { length: 16 };
};

export const convertEneColor4Result = (dataScore: EneColorResult[]): number[] & { length: 4 } => {
    const result = cloneDeep(eneColor4ResultOrder) as string[] | (number[] & { length: 4 });

    dataScore.forEach((item) => {
        const index = result.findIndex((i) => i === item.area);
        result[index] = item.score;
    });

    return result as number[] & { length: 4 };
};
