import React, { useEffect, useState } from 'react';
import { FaRegCircle } from 'react-icons/fa';
import { FaRegDotCircle } from 'react-icons/fa';

import { CHAR_MODE } from '@/constants/blockTypes';
import { ChoiceBlockType } from '@/types/block';
import { Checkbox, FormControlLabel, Radio, RadioGroup } from '@mui/material';

type Props = {
    content: ChoiceBlockType;
    onChange: (value: string) => void;
    activeMode: string;
    onEnded: () => void;
};

const ChoiceBlock = ({ content, activeMode, onChange, onEnded }: Props) => {
    const [choiseList, setChoiseList] = useState<string[]>([]);
    const [selectedItems, setSelectedItems] = useState<string[]>([]);

    const checkEmpty = () => {
        if (content?.referenceData.length) {
            const choises: string[] = [];
            let objValue = {};
            for (let i = 0; i < content?.referenceData.length; i++) {
                const item = content?.referenceData[i];
                if (!!item.fixedValue) {
                    objValue = {
                        ...objValue,
                        [item.fixedValue]: item.fixedValue,
                    };
                }
            }

            for (let key in objValue) {
                choises.push(key);
            }

            if (choises.length == 0) {
                onEnded();
            } else setChoiseList(choises);
        }
    };

    useEffect(() => {
        checkEmpty();
    }, []);

    useEffect(() => {
        if ((selectedItems.length == content.answerNumber || selectedItems.length == choiseList.length) && selectedItems.length) {
            onChange(JSON.stringify(selectedItems));
        }
    }, [selectedItems]);

    return (
        <div
            className={`choice-block px-[20px] rounded-[10px] py-[15px] border border-[#DBEFFA] ${activeMode == CHAR_MODE ? 'bg-[#DBEFFA]' : 'bg-white'}`}
        >
            <RadioGroup name="controlled-radio-buttons-group">
                {choiseList.map((item, index) => (
                    <FormControlLabel
                        key={index}
                        control={
                            <Checkbox
                                icon={<FaRegCircle color="#DBEFFA" className="!text-primary" />}
                                checkedIcon={<FaRegDotCircle className="text-primary" />}
                                checked={selectedItems.includes(item)}
                                onChange={() =>
                                    setSelectedItems((prev) =>
                                        prev.includes(item)
                                            ? prev.filter((selectedItem) => selectedItem !== item)
                                            : [...prev, item]
                                    )
                                }
                            />
                        }
                        className="text-[12px]"
                        label={item}
                    />
                ))}
            </RadioGroup>
        </div>
    );
};

export default ChoiceBlock;
