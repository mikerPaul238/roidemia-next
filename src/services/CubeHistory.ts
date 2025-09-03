import { ListParamsCubeHistory } from '@/components/CubeHistories';
import axiosInstance from '../utils/axiosInstance';

const getList = async (params: ListParamsCubeHistory, token: string) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const { data } = await axiosInstance.get(`/client/user/cube-history`, { params, ...config });
    return data.data;
};

const CubeHistoryApi = {
    getList,
};

export default CubeHistoryApi;
