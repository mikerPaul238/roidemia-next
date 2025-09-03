import { Content } from '@/types/content';
import axiosInstance from '../utils/axiosInstance';
import { API_RESPONSE } from '@/types';
import { AxiosRequestConfig } from 'axios';

interface contentLogParams {
    blocks: [];
    chapterId: string;
    userId: string;
}

const getContentData = async (contentId: string, token?: string, config?: AxiosRequestConfig) => {
    let url = `/client/contents/${contentId}`;
    if (token) url = url + `?token=${token}`;
    const { data } = await axiosInstance.get<API_RESPONSE<Content>>(url, { ...config });
    return data;
};

const getAndomContent = async (pageNumber: number, pageSize: number) => {
    const { data } = await axiosInstance.get(
        `/client/contents-mvp?page_number=${pageNumber}&page_size=${pageSize}&author=andom`
    );
    return data;
};

const getOtherContent = async (pageNumber: number, pageSize: number) => {
    const { data } = await axiosInstance.get(
        `client/contents-mvp?page_number=${pageNumber}&page_size=${pageSize}&author=other`
    );
    return data;
};

const getUserContent = async (pageNumber: number, pageSize: number, userID: string) => {
    const { data } = await axiosInstance.get(
        `client/contents-mvp/only-me?page_number=${pageNumber}&page_size=${pageSize}&userId=${userID}`
    );
    return data;
};

const checkEnterprise = async (contentId: string) => {
    const { data } = await axiosInstance.get<API_RESPONSE<any>>(`/client/contents/check-enterprise/${contentId}`);
    return data;
};

const contentLog = async (params: contentLogParams) => {
    const { data } = await axiosInstance.post('/client/contentLog', params);
    return data;
};

const ContentService = {
    getContentData,
    getAndomContent,
    getOtherContent,
    checkEnterprise,
    getUserContent,
};

export default ContentService;
