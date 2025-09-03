'use client';
import { Slider } from 'antd';
import { FC, useCallback, useState } from 'react';
import { BsSkipForwardFill } from 'react-icons/bs';
import { IoIosPause, IoIosPlay } from 'react-icons/io';
import { RiVolumeMuteFill, RiVolumeUpFill } from 'react-icons/ri';

interface PlayerControlProps {
    advanced?: boolean;
    volume?: number;
    onVolumeChange?: (volume: number) => void;
    isPlaying?: boolean;
    handleTogglePlay?: () => void;
    handleSkip?: () => void;
    muted?: boolean;
    toggleMuted?: () => void;
}

const PlayerControl: FC<PlayerControlProps> = ({
    advanced,
    handleSkip,
    volume,
    onVolumeChange,
    isPlaying,
    handleTogglePlay,
    muted,
    toggleMuted,
}) => {
    const [isShowVolumeSlider, setIsShowVolumeSlider] = useState(false);

    const toggleShowVolumeSlider = useCallback(() => {
        setIsShowVolumeSlider(!isShowVolumeSlider);
    }, [isShowVolumeSlider]);

    return (
        <>
            <div className="fixed z-10 bottom-2 left-0 flex flex-col items-center gap-y-2 bg-[#5bb3fa] p-2 rounded-r-md">
                {advanced ? (
                    <>
                        <div className="flex flex-col items-center gap-y-1 relative">
                            {isShowVolumeSlider && (
                                <Slider
                                    vertical
                                    max={100}
                                    min={0}
                                    value={volume}
                                    onChange={onVolumeChange}
                                    className="h-[100px] absolute bottom-[calc(100%+12px)]"
                                    onBlur={toggleShowVolumeSlider}
                                />
                            )}
                            <button onClick={toggleShowVolumeSlider} className="text-[#030508]">
                                {!!volume && !muted ? (
                                    <RiVolumeUpFill className="text-2xl" />
                                ) : (
                                    <RiVolumeMuteFill className="text-2xl" />
                                )}
                            </button>
                        </div>

                        <button onClick={handleTogglePlay} className="translate-x-[-2px] text-[#030508]">
                            {isPlaying ? <IoIosPause className="text-2xl" /> : <IoIosPlay className="text-2xl" />}
                        </button>

                        <button onClick={handleSkip} className="translate-x-[-2px] text-[#030508]">
                            <BsSkipForwardFill className="text-xl" />
                        </button>
                    </>
                ) : (
                    <button onClick={toggleMuted} className="text-[#030508]">
                        {!muted ? <RiVolumeUpFill className="text-2xl" /> : <RiVolumeMuteFill className="text-2xl" />}
                    </button>
                )}
            </div>
        </>
    );
};

export default PlayerControl;
