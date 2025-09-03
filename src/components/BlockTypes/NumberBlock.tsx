import React from 'react';
import { Slider } from 'antd';
import { FaCheckCircle } from 'react-icons/fa';
import { NumberBlockType } from '@/types/block';

type Props = {
    content: NumberBlockType;
    onChange: (value: string) => void;
};

const CustomHandles = ({ value, min, max }: any) => {
    return (
        <div className="custom-handles">
            <div className="custom-handle" style={{ left: `${((value - min) * 100) / (max - min)}%` }}>
                <span>{value ?? 0}</span>
            </div>
        </div>
    );
};

const NumberBlock = (props: Props) => {
    const { content, onChange } = props;
    const [value, setValue] = React.useState(content?.min);

    return (
        <div className="number-block flex items-center justify-center w-full h-[60px] px-[16px] bg-[#ECF0F8] prose text-xs rounded-[10px] border border-[#DBEFFA] py-3">
            <span className="pr-[32px] text-[12px] font-[700] text-[#52B0F0]">{content?.min ?? 0}</span>
            <div className="slider">
                <Slider
                    max={content?.max ?? 0}
                    min={content?.min ?? 0}
                    className="mt-[12px]"
                    value={value}
                    tooltipVisible={false}
                    onChange={(val) => setValue(val)}
                    handleStyle={{ width: '40px', height: '40px', opacity: 0, transform: 'translate(-40%, -40%)' }}
                />
                <CustomHandles min={content?.min ?? 0} max={content?.max ?? 0} value={value} />
            </div>
            <div className="pl-[32px] text-[#52B0F0] flex items-center justify-center  text-[12px] font-[700]">
                {content?.max ?? 0}{' '}
                <FaCheckCircle onClick={() => onChange(String(value))} className="ml-[12px] cursor-pointer" size={18} />
            </div>
        </div>
    );
};

export default NumberBlock;
