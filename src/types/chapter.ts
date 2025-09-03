import { Creator, EnterpriseSetting } from './user';

export interface Chapter {
    id: string;
    isBanner: boolean;
    contentId: string;
    separateSettings: {
        thumbnail: string;
        course: string;
        description: string;
        title: string;
    };
    isTool: boolean;
    title: string;
    description?: string;
    createdAt: number;
    uRoidTemplateIds: Array<string>;
    isDeleted: boolean;
    uRoidName: string;
    isAbleComment: boolean;
    thumbnailPopup: string;
    mentoroids: Array<string>;
    cube: number;
    isShowBanner: boolean;
    thumbnail: string;
    uRoidTemplateId: string;
    deeplink: string;
    isNeedEneTest: boolean;
    actionCharacterIds: Array<string>;
    chapterType: string;
    chapterIndex: number;
    isDisabled?: boolean;
    publishedDate: string;
    enecolorIds: Array<string>[];
    dataStructureIds: Array<string>;
    viewOptions: Array<string>;
    embedData: {
        isResponsive: boolean;
        embedHeight: string;
        embedWidth: string;
        src: string;
        embedHtml: string;
    };
    isPublicByContent: boolean;
    updatedAt: number;
    readStatus: string;
    needCreateURoidList: any;
    energyCube: number;
    status: string;
    purchaseRequired: boolean;
    aiFee: string;
}

export interface Chapters {
    startByChapterId: string;
    chapters: Chapter[];
    tools: Array<string>[];
}

export interface ChapterDetail {
    creator: Creator;
    userSettings: EnterpriseSetting;
    chapter: Chapter;
}
