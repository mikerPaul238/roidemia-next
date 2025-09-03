import { MessageFromOldChat } from '@/types/message';
import axiosInstance from '../utils/axiosInstance';
import { API_RESPONSE } from '@/types';
import { Chapters } from '@/types/chapter';
import { CharacterBlock } from '@/types/character';
import { AxiosRequestConfig } from 'axios';

export interface ChapterBlocksParams {
    userId: string;
    token?: string;
}

export interface ChaptersParams {
    contentId: string;
    deviceId?: string;
    userId?: string;
}

export interface ChapterParams {
    token?: string;
    userId?: string;
}

const blocksWithPreload = async (chapterId: string, userId: string) => {
    const { data } = await axiosInstance.get(`/client/chapters/${chapterId}/blocks-with-preload?userId=${userId}`);

    return data;
};

const getChapterData = async (chapterId: string, params?: ChapterParams, config?: AxiosRequestConfig) => {
    const _searchParams = new URLSearchParams(params as any).toString();
    const _params = _searchParams ? `?${_searchParams}` : '';

    const { data } = await axiosInstance.get<API_RESPONSE<any>>(`/client/chapters/${chapterId}${_params}`, {
        ...config,
    });

    return data;
};

const getChapterBlocks = async (chapterId: string, params: ChapterBlocksParams, config?: AxiosRequestConfig) => {
    const _searchParams = new URLSearchParams(params as any).toString();
    const _params = _searchParams ? `?${_searchParams}` : '';

    const { data } = await axiosInstance.get<API_RESPONSE<CharacterBlock>>(
        `/client/chapters/${chapterId}/blocks${_params}`,
        {
            ...config,
        }
    );

    return data;
};

const getBlockMessages = async (userId: string, contentId: string, blockId: string): Promise<MessageFromOldChat[]> => {
    const { data } = await axiosInstance.get(
        `/client/chatGPT/history/${userId}?contentId=${contentId}&blockId=${blockId}`
    );

    return data?.data[0]?.conversation?.map((item: any) => ({
        ...item,
        createdAt: data.data[0].createdAt,
    }));
};

const getChapters = async (params: ChaptersParams, config?: AxiosRequestConfig) => {
    const _searchParams = new URLSearchParams(params as any).toString();
    const _params = _searchParams ? `?${_searchParams}` : '';
    const { data } = await axiosInstance.get<API_RESPONSE<Chapters>>(`/client/v2/chapters${_params}`, { ...config });

    return data;
};

const readProcess = async (userId: string, chapterId: string, blockIndex: number) => {
    await axiosInstance.post('/v2/chapters/read/progress', {
        userId,
        chapterId,
        currentContentIndex: blockIndex,
    });
};

const finished = async (userId: string, chapterId: string) => {
    const { data } = await axiosInstance.post('/v2/chapters/read/finished', { chapterId, userId });
    return data;
};

const getChapterLikeCount = async (chapterId: string, userId: string) => {
    const { data } = await axiosInstance.get(`/client/chapters/${chapterId}/like?deviceId=${userId}&getData=true`);
    // const { data } = await axiosInstance.get(
    //     `/client/users/${chapterId}/chapters/favorite`
    // );
    return data;
};
const likeChapter = async (chapterId: string, userId: string) => {
    const { data } = await axiosInstance.get(`/client/chapters/${chapterId}/like?deviceId=${userId}&getData=false`);
    // const { data } = await axiosInstance.post(
    //     `/client/users/chapters/favorite`,{
    //         isFavorite: true,
    //         userId: userId,
    //         chapterId: chapterId
    //     }
    // );
    return data;
};

const onGetDeepLink = async (contentId: string, chapterId: string) => {
    const { data } = await axiosInstance.post(`/v2/unilink`, {
        contentId,
        chapterId,
    });

    return data;
};
const storageUserDataV2 = async (userId: string, storageId: string, value: string, fieldPath: string) => {
    const { data } = await axiosInstance.post(`/client/storageUserDataV2`, {
        id: userId,
        data: {
            storageId: storageId,
            value: value,
            fieldPath: fieldPath,
        },
    });
    return data;
};
const getStorageUserDataV2 = async (userId: string) => {
    const { data } = await axiosInstance.get(`/client/storageUserDataV2/${userId}`);
    return data.data;
};

const toggleLikeChapter = async (chapterId: string, uid: string) => {
    await axiosInstance.get(`/client/chapters/${chapterId}/like?deviceId=${uid}&getData=false`);
};

interface LikeStatus {
    likeCount: number;
    liked: boolean;
}

const getLikeQuantity = async (chapterId: string, uid: string) => {
    const { data } = await axiosInstance.get<API_RESPONSE<LikeStatus>>(
        `/client/chapters/${chapterId}/like?deviceId=${uid}&getData=true`
    );

    return data?.data;
};

const donate = async (chapterId: string, cube: string) => {
    const { data } = await axiosInstance.post('client/chapters/donate', {
        chapterId: chapterId,
        cube: cube,
    });
    return data?.data;
};

const ChapterService = {
    blocksWithPreload,
    getChapterData,
    getChapterBlocks,
    getBlockMessages,
    getChapters,
    readProcess,
    getChapterLikeCount,
    likeChapter,
    onGetDeepLink,
    storageUserDataV2,
    getStorageUserDataV2,
    toggleLikeChapter,
    getLikeQuantity,
    finished,
    donate,
};

export default ChapterService;
