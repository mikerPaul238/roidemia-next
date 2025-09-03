import { Block } from './block';
import { Chapter } from './chapter';
import { Creator } from './user';

export interface Voice {
    id: string;
    volume: number;
    speed: number;
    pitch: number;
    key: string;
    source: string;
    voiceName: string;
    emotion: string;
    emotion_level: number;
}

export interface Motion {
    id?: string;
    name?: string;
    url?: string;
    isDefault?: boolean;
}

export interface CharacterBlock {
    id: string;
    avatar: string;
    isAction: boolean;
    motionId?: string;
    voiceId?: string;
    isShow: boolean;
    isVoice: boolean;
    position: string;
    characterPrompt1?: string;
    characterPrompt2?: string;
    isURoidTemplate?: boolean;
    voice: Voice;
    bgColor?: string;
    motion?: Motion;
}

export interface CharacterBlock {
    modelIds: Array<string>;
    isContinuousChat: boolean;
    blocks: Block[];
    isChatMode: boolean;
    chapter: Chapter;
    creator: Creator;
    currentContentIndex: number;
}
