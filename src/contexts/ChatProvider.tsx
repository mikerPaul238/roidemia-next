'use client';

import { DEFAULT_AUDIO_SETTINGS } from '@/constants/embed';
import { AudioControl } from '@/types/embed';
import { createContext, useRef, useState } from 'react';

interface ChatProviderProps {
    children: React.ReactNode;
}

interface ChatContext {
    audioSettings: any;
    setAudioSettings: (value: any) => void;
    audioRef: any;
    audioControl: AudioControl;
    setAudioControl: (value: AudioControl) => void;
    toggleMuted: () => void;
    handlePlay: () => void;
    handlePause: () => void;
    handleSkip: () => void;
}

export const ChatContext = createContext({} as ChatContext);

const ChatProvider: React.FC<ChatProviderProps> = ({ children }) => {
    const [audioSettings, setAudioSettings] = useState(DEFAULT_AUDIO_SETTINGS);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [audioControl, setAudioControl] = useState<AudioControl>({
        isPlaying: false,
        source: '',
    });

    if (audioRef.current) {
        audioRef.current.volume = audioSettings.volume / 100;
    }

    const toggleMuted = () => {
        if (!audioSettings.muted) {
            handlePause();
            // handleAudioEnded();
        }
        setAudioSettings((prev) => ({
            ...prev,
            muted: !prev.muted,
        }));
    };

    const handlePlay = () => {
        if (audioRef.current) {
            audioRef.current!.muted = false;
            audioRef.current.play();
            setAudioControl((prev) => ({
                ...prev,
                isPlaying: true,
            }));
        }
    };

    const handlePause = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            setAudioControl((prev) => ({
                ...prev,
                isPlaying: false,
            }));
        }
    };

    const handleSkip = () => {
        // if (isPending) return;

        if (audioRef.current?.src && audioControl.source) {
            audioRef.current.src = '';
            // handleAudioEnded?.();
        }
    };

    return (
        <ChatContext.Provider
            value={{
                audioSettings,
                setAudioSettings,
                audioRef,
                audioControl,
                setAudioControl,
                toggleMuted,
                handlePlay,
                handlePause,
                handleSkip,
            }}
        >
            {children}
        </ChatContext.Provider>
    );
};

export default ChatProvider;
