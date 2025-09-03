import { CharacterBlock } from '@/types/character';

// @ts-ignore
export const DEFAULT_CHARACTER: CharacterBlock = {
    id: 'character_sNBgLIxq',
    avatar: 'https://firebasestorage.googleapis.com/v0/b/mentoroid-dev.appspot.com/o/images%2FAiRabbit.png?alt=media&token=f5fbd066-6e5d-4e02-a35c-be3ffde34191',
    characterPrompt1: 'おはようございます',
    characterPrompt2: 'ありがとございました',
    voice: {
        id: 'voice_xnFWFh0t',
        volume: 100,
        speed: 100,
        pitch: 100,
        key: '6eb6136df89d19e2b0e2817496a4610f',
        source: 'readSpeaker',
        voiceName: 'Tsuna',
        emotion: 'happiness',
        emotion_level: 1,
    },
    isAction: true,
    isShow: true,
    isVoice: true,
    position: 'center',
};
