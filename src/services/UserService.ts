import { USER_CONTENT_LIMIT } from '@/constants/pagination';
import { API_RESPONSE } from '@/types';
import { Content } from '@/types/content';
import { FollowCountResponse, IUser } from '@/types/user';
import { AxiosRequestConfig } from 'axios';
import axiosInstance from '../utils/axiosInstance';

interface Option {
    pageSize?: number;
    page?: number;
    tab?: string;
}

interface ResponseContentForUser {
    pageNumber: number;
    pageSize: number;
    contents: Content[];
    count: number;
    totalPages: number;
}

const syncData = async (deviceId: string, userId: string) => {
    const { data } = await axiosInstance.post('/v2/user/syncData', {
        deviceId,
        userId,
    });
    return data;
};

const getContent = async (userId: string, option: Option = {}) => {
    const { page = 1, pageSize = USER_CONTENT_LIMIT } = option;

    const { data } = await axiosInstance.get<API_RESPONSE<ResponseContentForUser>>(
        `/client/users/content-list?user_id=${userId}&page_size=${pageSize}&page_number=${page}`
    );

    return data.data;
};

const getContentByUserId = async (userId: string, option: Option = {}) => {
    const { page = 1, tab = 'new' } = option;

    const { data } = await axiosInstance.get<API_RESPONSE<ResponseContentForUser>>(
        `/client/studios/content-list?userId=${userId}&pageNumber=${page}&tab=${tab}`
    );

    return data.data;
};

const getCountFollow = async () => {
    const { data } = await axiosInstance.get<API_RESPONSE<FollowCountResponse>>(`/client/studios`);
    return data.data;
};

const getFollowCountsByNickname = async (nickname: string) => {
    const { data } = await axiosInstance.get<API_RESPONSE<FollowCountResponse>>(`/client/studios/${nickname}`);
    return data.data;
};

interface XToken {
    xtoken: string;
}

const genXToken = async () => {
    const { data } = await axiosInstance.post<API_RESPONSE<XToken>>('/client/auth/generate-xtoken');

    return data.data.xtoken;
};

const getUserWithXToken = async (xtoken: string) => {
    const { data } = await axiosInstance.get<API_RESPONSE<IUser>>(`/client/auth/xtoken/${xtoken}`);

    return data.data;
};

const getUserData = async (config?: AxiosRequestConfig) => {
    const { data } = await axiosInstance.get<API_RESPONSE<IUser>>(`/client/users/info`, { ...config });
    return data.data;
};

const followUser = async (followeeId: string) => {
    const { data } = await axiosInstance.post<API_RESPONSE<any>>(`/client/studios/following?id=${followeeId}`);
    return data;
};

const UserService = {
    getContent,
    syncData,
    genXToken,
    getUserWithXToken,
    getUserData,
    getContentByUserId,
    getCountFollow,
    getFollowCountsByNickname,
    followUser,
};

export default UserService;
