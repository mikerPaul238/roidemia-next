import React, { FC } from 'react';

interface RightProps {
    content: string;
}

const Right: FC<RightProps> = ({ content }) => {
    return (
        <div className="bg-white py-3 pr-5 pl-6 rounded-[10px] border border-[#DBEFFA] w-fit ml-auto max-w-[calc(100%-20px)] overflow-hidden">
            <span className="text-xs text-black break-words whitespace-pre-wrap">{content}</span>
        </div>
    );
};

export default Right;
