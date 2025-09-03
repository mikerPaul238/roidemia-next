import { CHAT_RULES } from '@/constants/chat';
import { CharacterBlock } from './character';
import { Block, ChoiceBlockType, TimerBlockType, VideoBlockType } from './block';

export interface MessageKuden {
    content: string;
    isUser: boolean;
    isPending: boolean;
    createdAt: string;
    character?: CharacterBlock;
    activeMode?: string;
}

export enum MessageType {
    LEFT = 'left',
    RIGHT = 'right',
    IMAGE = 'image',
    SLIDE = 'slide',
    VIDEO = 'video',
    YOUTUBE = 'youtube',
    VIMEO = 'vimeo',
    CHOICE = 'choice',
    TIMER_START = 'timer_start',
    GRAPH = 'graph',
    GRAPH_4 = 'graph_4',
}

export interface Message {
    content?: string | VideoBlockType | ChoiceBlockType | TimerBlockType;
    type: MessageType;
    character?: CharacterBlock;
    createdAt: string;
    block?: Block;
    activeMode?: string;
    isOpenAi?: boolean;
    graphData?: (number[] & { length: 16 }) | (number[] & { length: 4 });
    storages?: any;
}

export interface MessageFromOldChat {
    role: CHAT_RULES;
    content: string;
    createdAt: string;
}
