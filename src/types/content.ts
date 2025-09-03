import { EmbedData } from '.';
import { Enumerate } from './computedRange';
import type { Chapter as IChapter } from './chapter';

export interface Basic {
    freeAll?: boolean;
    purchaseAll?: boolean;
    waitForFree?: boolean;
}

interface Chapter {
    free?: number[];
    purchase?: number;
    waitForFree?: number[];
    listChanged?: string[];
    changed?: boolean;
}

export interface CubeOptions {
    cube?: number;
    basic?: Basic;
    chapter?: Chapter;
}

export type ReleaseOptionsType = 'none' | 'weekly' | 'biweekly' | 'monthly';

export interface ReleaseOptions {
    type?: ReleaseOptionsType;
    day?: Enumerate<7>;
    week?: Enumerate<6>;
}

export interface separateSettings {
    course?: string;
    title: string;
    description: string;
    thumbnail: string;
}
export interface Mentoroid {
    id?: string;
    name?: string;
    avatar?: string;
}
export interface Author {
    studioName?: string;
    authorName?: String;
    avatar?: string;
    studioId?: string;
}

export interface Content {
    categories?: { id: string; index: number }[];
    id?: string;
    userId?: string;
    title?: string;
    deeplink?: string;
    imageTitle?: string;
    thumbnail?: string;
    dataStructureIds?: string[];
    mentoroids?: Mentoroid[];
    folderId?: string;
    description?: string;
    cubeOptions?: CubeOptions;
    releaseOptions?: ReleaseOptions;
    viewOptions?: string[];
    isDeleted?: boolean;
    categoriesId?: string[];
    isAbleComment?: boolean;
    isAbleSkip?: boolean;
    schoolAI?: boolean;
    businessB?: boolean;
    withFriend?: boolean;
    adviceC?: boolean;
    createdAt?: any;
    updatedAt?: any;
    index?: number;
    separateSettings?: separateSettings;
    embedData?: EmbedData;
    author?: Author;
    likeCount?: number;
    chapterCount?: number;
    defaultMode?: string;
}

export interface ContentWithChapter {
    chapters: IChapter[];
}
