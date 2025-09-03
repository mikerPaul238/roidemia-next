import { CharacterBlock } from './character';

export interface Block {
    id: string;
    index?: number;
    type: string;
    audioUrl: string;
    audioName: string;
    previewAudioUrl: string;
    imageUrl: string;
    characters: CharacterBlock[];
    isAction?: boolean;
    motionId?: string;
    voiceId?: string;
    isShow?: boolean;
    isVoice?: boolean;
    position?: string;
    isDeleted: boolean;
    isShowLog: boolean;
    showSlideId?: string;
    delayTime?: number;
    isHidden?: boolean;
    data?: Record<string, any>;
}

export interface VideoBlockType {
    autoPlay: boolean;
    endAt: number;
    isFullScreen: boolean;
    startAt: number;
    url: string;
    type: string;
}

interface ReferenceChoice {
    fixedValue: string;
    dataInput: string;
}

export interface ResultData {
    dataInput?: string;
    parentId?: string;
    fieldPath?: string;
}

export interface ChoiceBlockType {
    referenceData: ReferenceChoice[];
    answerNumber: number;
    dataInput: string;
    parentId: string;
}

interface ReferenceTimer {
    userInput: string;
}

export interface TimerBlockType {
    color: string;
    countType: string;
    groupsHourStructure?: ReferenceTimer;
    groupsMinuteStructure?: ReferenceTimer;
    groupsSecondStructure?: ReferenceTimer;
}

export interface NumberBlockType {
    maxText: number;
    min: number;
    max: number;
    fieldPath: string;
    dataInput: string;
    parentId: string;
    isEneColorBar: boolean;
    isDeleted: boolean;
    id: string;
    type: string;
}

export interface BackgroundBlockType {
    bgColor: string;
    bgImg: string;
}
