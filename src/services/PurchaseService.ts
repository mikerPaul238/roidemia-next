import axios from 'axios';
import axiosInstance from '../utils/axiosInstance';
import { LLMModels } from '@/types/other';

const energyCube = async (userId: string) => {
    const { data } = await axiosInstance.get(`/client/energyCube/${userId}`);
    return data?.data?.energyCube || 0;
};

const buyChapter = async (userId: string, chapterId: string, cube: number) => {
    const { data } = await axiosInstance.post(`chapter/${chapterId}/purchase`, {
        userId: userId,
        cube: cube,
    });
    return data?.data?.energyCube || 0;
};

const getLLMModels = async (): Promise<LLMModels> => {
    const { data } = await axiosInstance.get(`/v2/llmModels`);
    return data.data;
};

const PurchaseService = {
    energyCube,
    buyChapter,
    getLLMModels,
};

export default PurchaseService;
