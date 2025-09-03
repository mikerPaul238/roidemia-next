import { AxiosRequestConfig } from 'axios';
import axiosInstance from '../utils/axiosInstance';

interface Params {
    contentId: string;
}

const minusCubeEmbeded = async (contentId: string, chapterId: string) => {
    const { data } = await axiosInstance.post('/client/studios/chapter-embedded', { contentId, chapterId });
    return data;
};

const getInfo = async (config?: AxiosRequestConfig | undefined) => {
    const res = await axiosInstance.get('/v2/studios/info', { ...config });
    return res.data.data;
};

const StudioService = {
    minusCubeEmbeded,
    getInfo,
};

export default StudioService;
