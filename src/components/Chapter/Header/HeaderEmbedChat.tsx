import { SoundSwitch } from '@/components/UI';
import { FC } from 'react';
import { FaRegLightbulb } from 'react-icons/fa';

interface HeaderEmbedChatProps {
    isOpenPermissionModal: boolean;
    audioSettings: any;
    toggleMuted: () => void;
}

const HeaderEmbedChat: FC<HeaderEmbedChatProps> = ({ isOpenPermissionModal, audioSettings, toggleMuted }) => {
    return (
        <div className="flex w-full items-center gap-x-2 pb-2 pt-2 z-10 bg-white">
            {!isOpenPermissionModal && (
                <SoundSwitch className="bg-[#3E72DE] ml-5" isOn={!audioSettings.muted} onToggle={toggleMuted} />
            )}
        </div>
    );
};

export default HeaderEmbedChat;
