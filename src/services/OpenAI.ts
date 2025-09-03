import axiosInstance from '../utils/axiosInstance';

interface Params {
    userId: string;
    question: string;
    chapterId: string;
    contentId: string;
    blockId: string;
    modelId?: string;
    isFirstChat: boolean;
    isEmbed: boolean;
    isEnterprise: boolean;
    nameVariable: string;
    isPreview: boolean;
}

const askAI = async (payload: Params) => {
    const { data } = await axiosInstance.post('/client/ask-ai', payload);
    return data.data;
};

const OpenAI = {
    askAI,
};

export default OpenAI;
