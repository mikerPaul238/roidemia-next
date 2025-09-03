import cn from '@/utils/cn';
import { ArcElement, Chart, RadialLinearScale } from 'chart.js';

import React, { FC } from 'react';
import { PolarArea } from 'react-chartjs-2';

interface GraphProps {
    data: number[] & { length: 16 };
    className?: string;
}

Chart.register(RadialLinearScale, ArcElement);

const Graph16Block: FC<GraphProps> = ({ data, className }) => {
    return (
        <div className={cn('aspect-square rounded-full relative', className)}>
            <img src="/img/graph.png" className="w-full object-contain" alt="" />

            <div className="absolute z-[1] top-[18.7%] left-[18.7%] right-[18.15%] bottom-[18.15%] -translate-x-[1px] -translate-y-[1px]">
                <PolarArea
                    data={{
                        labels: ['Red', 'Green', 'Yellow', 'Grey', 'Blue'],
                        datasets: [
                            {
                                data: data,
                                backgroundColor: [
                                    '#e61f18',
                                    '#e61f18',
                                    '#e61f18',
                                    '#e61f18',
                                    '#359cd7',
                                    '#359cd7',
                                    '#359cd7',
                                    '#359cd7',
                                    '#40ad36',
                                    '#40ad36',
                                    '#40ad36',
                                    '#40ad36',
                                    '#f2dc24',
                                    '#f2dc24',
                                    '#f2dc24',
                                    '#f2dc24',
                                ],
                                borderWidth: 0,
                            },
                        ],
                    }}
                    options={{
                        scales: {
                            r: {
                                grid: {
                                    display: false,
                                },
                                ticks: {
                                    display: false,
                                },
                            },
                        },
                    }}
                />
            </div>
        </div>
    );
};

export default Graph16Block;
