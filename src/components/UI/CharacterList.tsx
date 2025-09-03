import { CharacterBlock } from '@/types/character';
import cn from '@/utils/cn';
import { useEffect, useMemo } from 'react';

type Props = {
    leftChar?: CharacterBlock | null;
    centerChar?: CharacterBlock | null;
    rightChar?: CharacterBlock | null;
    setLeftChar: (char: CharacterBlock | null) => void;
    setCenterChar: (char: CharacterBlock | null) => void;
    setRightChar: (char: CharacterBlock | null) => void;
    characters?: CharacterBlock[];
    activeCharacter?: CharacterBlock | null;
    isEmbed?: boolean;
};

const CharacterList = ({
    leftChar,
    centerChar,
    rightChar,
    setLeftChar,
    setCenterChar,
    setRightChar,
    characters,
    activeCharacter,
    isEmbed,
}: Props) => {
    useEffect(() => {
        if (characters) {
            const left: typeof characters = characters.filter((char) => char.position === 'left' && char.isShow);
            const center: typeof characters = characters.filter((char) => char.position === 'center' && char.isShow);
            const right: typeof characters = characters.filter((char) => char.position === 'right' && char.isShow);
            let combinedArray = left.concat(center, right);
            if (combinedArray.length === 3) {
                const [left, center, right] = combinedArray;
                setLeftChar(left);
                setCenterChar(center);
                setRightChar(right);
            }
            if (combinedArray.length === 2) {
                const [firstChar, secondChar] = combinedArray;
                if (left.length === 2) {
                    setLeftChar(firstChar);
                    setCenterChar(secondChar);
                } else if (center.length === 2) {
                    setCenterChar(firstChar);
                    setRightChar(secondChar);
                } else if (right.length === 2) {
                    setCenterChar(firstChar);
                    setRightChar(secondChar);
                } else {
                    combinedArray.forEach((char) => {
                        handlePosition(char);
                    });
                }
            }
            if (combinedArray.length === 1) {
                const char = combinedArray[0];
                handlePosition(char);
            }
        }
    }, [characters]);

    const handlePosition = (char: CharacterBlock) => {
        switch (char.position) {
            case 'left':
                setLeftChar(char);
                break;
            case 'center':
                setCenterChar(char);
                break;
            case 'right':
                setRightChar(char);
                break;
            default:
                break;
        }
    };

    const characterQuantity = useMemo(() => {
        let quantity = 0;
        if (leftChar) quantity++;
        if (centerChar) quantity++;
        if (rightChar) quantity++;
        return quantity;
    }, [leftChar, centerChar, rightChar]);

    if (!characterQuantity) return null;

    return (
        <>
            <div
                className={cn('mt-4', {
                    'h-[220px]': characterQuantity === 1,
                    'h-[236px]': characterQuantity === 2 && isEmbed,
                    'h-[240px]': characterQuantity === 3 && isEmbed,
                    'h-[180px]': characterQuantity === 2 && !isEmbed,
                    'h-[140px]': characterQuantity === 3 && !isEmbed,
                })}
            />
            <div
                className={cn(
                    'flex-1 justify-center items-end absolute bottom-0 left-4 right-4 py-5 grid gap-x-8 mb-4',
                    {
                        'grid-cols-3': characterQuantity === 3,
                        'grid-cols-2': characterQuantity === 2,
                        'grid-cols-1': characterQuantity === 1,
                        'px-10': characterQuantity < 3,
                    }
                )}
            >
                {leftChar && (
                    <div>
                        <img
                            key={leftChar?.id}
                            src={leftChar?.motion?.url ?? leftChar?.avatar ?? ''}
                            alt={leftChar ? `leftChar ${leftChar.id}` : ''}
                            className={cn(
                                'transition-all rounded-[10px] duration-300 object-cover col-span-1 mx-auto aspect-square max-h-[200px]',
                                {
                                    'scale-125 border border-[#3b82f680]':
                                        activeCharacter?.id === leftChar.id && characterQuantity > 1,
                                    'origin-[20%_50%]': characterQuantity === 3,
                                }
                            )}
                        />
                    </div>
                )}
                {centerChar && (
                    <div>
                        <img
                            key={centerChar?.id}
                            src={centerChar?.motion?.url ?? centerChar?.avatar ?? ''}
                            alt={centerChar ? `centerChar ${centerChar.id}` : ''}
                            className={cn(
                                'transition-all rounded-[10px] duration-300 object-cover col-span-1 mx-auto aspect-square max-h-[200px]',
                                {
                                    'scale-125 border border-[#3b82f680]':
                                        activeCharacter?.id === centerChar.id && characterQuantity > 1,
                                }
                            )}
                        />
                    </div>
                )}
                {rightChar && (
                    <div>
                        <img
                            key={rightChar?.id}
                            src={rightChar?.motion?.url ?? rightChar?.avatar ?? ''}
                            alt={rightChar ? `rightChar ${rightChar.id}` : ''}
                            className={cn(
                                'transition-all rounded-[10px] duration-300 object-cover col-span-1 mx-auto aspect-square max-h-[200px]',
                                {
                                    'scale-125 border border-[#3b82f680]':
                                        activeCharacter?.id === rightChar.id && characterQuantity > 1,
                                    'origin-[70%_50%]': characterQuantity === 3,
                                }
                            )}
                        />
                    </div>
                )}
            </div>
        </>
    );
};

export default CharacterList;
