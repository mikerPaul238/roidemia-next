import cn from '@/utils/cn';
import { FC } from 'react';
import { MdOutlineVolumeUp, MdOutlineVolumeOff } from 'react-icons/md';

interface SoundSwitchProps {
    isOn?: boolean;
    onToggle?: (isOn: boolean) => void;
    className?: string;
}

const SoundSwitch: FC<SoundSwitchProps> = ({ isOn, onToggle, className }) => {
    return (
        <div
            onClick={() => onToggle?.(!isOn)}
            className={cn(
                'h-8 w-16 rounded-full flex p-[2px] justify-between items-center text-white relative',
                className
            )}
        >
            <button className="h-7 w-7 flex items-center justify-center">
                <MdOutlineVolumeUp className="text-lg" />
            </button>
            <button className="h-7 w-7 flex items-center justify-center">
                <MdOutlineVolumeOff className="text-lg" />
            </button>
            <span
                className={cn(
                    'bg-[rgba(255,255,255,0.32)] absolute top-[2px] bottom-[2px] w-7 rounded-full transition-all duration-300 ease-in-out cursor-pointer right-[2px]',
                    isOn && '-translate-x-8'
                )}
            ></span>
        </div>
    );
};

export default SoundSwitch;
