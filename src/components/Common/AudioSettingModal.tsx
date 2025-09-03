'use client';
import { CHARACTER_AUDIO_SETTINGS } from '@/constants/localStorageKeys';
import { CharacterBlock } from '@/types/character';
import { Modal } from '@mui/material';
import { Slider } from 'antd';
import { useEffect, useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { useLocalStorage } from 'usehooks-ts';
import { create } from 'zustand';

interface AudioSettingModalProps {
    isOpen: boolean;
    close: () => void;
    open: (char: CharacterBlock) => void;
    char: CharacterBlock | null;
}

export const useAudioSettingModal = create<AudioSettingModalProps>((set) => ({
    isOpen: false,
    close: () => set({ isOpen: false, char: null }),
    open: (char) => set({ isOpen: true, char }),
    char: null,
}));

const STEP = 10;
const MIN = 0;
const MAX = 200;
const DEFAULT = 100;

interface CharVoiceSetting {
    pitch: number;
    volume: number;
    speed: number;
}

const AudioSettingModal = () => {
    const { char, close, isOpen } = useAudioSettingModal();

    const [characterAudioSettings, setCharacterAudioSettings] = useLocalStorage<Record<string, CharVoiceSetting>>(
        CHARACTER_AUDIO_SETTINGS,
        {}
    );

    const [pitch, setPitch] = useState(DEFAULT);
    const [volume, setVolume] = useState(DEFAULT);
    const [speed, setSpeed] = useState(DEFAULT);

    useEffect(() => {
        if (!char) return;

        setPitch(characterAudioSettings[String(char?.id)]?.pitch ?? DEFAULT);
        setVolume(characterAudioSettings[String(char?.id)]?.volume ?? DEFAULT);
        setSpeed(characterAudioSettings[String(char?.id)]?.speed ?? DEFAULT);
    }, [char]);

    const increasePitch = () => {
        setPitch((prev) => (prev + STEP < MAX ? prev + STEP : MAX));
    };

    const decreasePitch = () => {
        setPitch((prev) => (prev - STEP > MIN ? prev - STEP : MIN));
    };

    const increaseVolume = () => {
        setVolume((prev) => (prev + STEP < MAX ? prev + STEP : MAX));
    };

    const decreaseVolume = () => {
        setVolume((prev) => (prev - STEP > MIN ? prev - STEP : MIN));
    };

    const increaseSpeed = () => {
        setSpeed((prev) => (prev + STEP < MAX ? prev + STEP : MAX));
    };

    const decreaseSpeed = () => {
        setSpeed((prev) => (prev - STEP > MIN ? prev - STEP : MIN));
    };

    const handleReset = () => {
        setPitch(char?.voice?.pitch ?? DEFAULT);
        setVolume(char?.voice?.volume ?? DEFAULT);
        setSpeed(char?.voice?.speed ?? DEFAULT);
    };

    const hanleApply = () => {
        setCharacterAudioSettings((prev) => ({
            ...prev,
            [String(char?.id)]: {
                pitch,
                volume,
                speed,
            },
        }));
        close();
    };

    return (
        <Modal open={isOpen} onClose={close} className="flex items-center justify-center">
            <div className="flex w-[400px] flex-col bg-white rounded-xl overflow-hidden gap-y-5 outline-none">
                <div className="py-2 flex justify-center border-b border-[#d9d9d9]">
                    <span className="text-black text-lg font-bold">基本の声の設定</span>
                </div>

                <div className="flex justify-center">
                    <img src={char?.avatar} className="w-14 h-14 object-cover rounded-full" alt="" />
                </div>

                <div className="flex flex-col gap-y-4 px-6 pb-5">
                    <div className="flex flex-col">
                        <span className="text-sm text-black">高さ:</span>
                        <div className="flex items-center gap-x-3">
                            <button onClick={decreasePitch} className="text-black">
                                <FiMinus />
                            </button>
                            <div className="flex-1 flex items-center">
                                <Slider
                                    defaultValue={pitch}
                                    value={pitch}
                                    max={MAX}
                                    min={MIN}
                                    onChange={(value) => setPitch(value)}
                                    className="w-full"
                                />
                            </div>
                            <button onClick={increasePitch} className="text-black">
                                <FiPlus />
                            </button>
                            <span className="text-sm w-6">{pitch}</span>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-sm text-black">大きさ:</span>
                        <div className="flex items-center gap-x-3">
                            <button onClick={decreaseVolume} className="text-black">
                                <FiMinus />
                            </button>
                            <div className="flex-1 flex items-center">
                                <Slider
                                    defaultValue={volume}
                                    value={volume}
                                    max={MAX}
                                    min={MIN}
                                    onChange={(value) => setVolume(value)}
                                    className="w-full"
                                />
                            </div>
                            <button onClick={increaseVolume} className="text-black">
                                <FiPlus />
                            </button>
                            <span className="text-sm w-6">{volume}</span>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <span className="text-sm text-black">速さ:</span>
                        <div className="flex items-center gap-x-3">
                            <button onClick={decreaseSpeed} className="text-black">
                                <FiMinus />
                            </button>
                            <div className="flex-1 flex items-center">
                                <Slider
                                    defaultValue={speed}
                                    value={speed}
                                    max={MAX}
                                    min={MIN}
                                    onChange={(value) => setSpeed(value)}
                                    className="w-full"
                                />
                            </div>
                            <button onClick={increaseSpeed} className="text-black">
                                <FiPlus />
                            </button>
                            <span className="text-sm w-6">{speed}</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center mb-[24px]">
                    <button
                        onClick={handleReset}
                        className="w-[80px] flex items-center justify-center mr-[24px] border-[1px] border-[#ccc] bg-white py-[2px] rounded-[4px]"
                    >
                        リセット
                    </button>
                    <button
                        onClick={hanleApply}
                        className="w-[80px] flex items-center justify-center border-[1px] text-white bg-[#3E72DE] py-[2px] rounded-[4px]"
                    >
                        適用
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default AudioSettingModal;
