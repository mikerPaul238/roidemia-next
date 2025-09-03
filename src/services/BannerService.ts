import axiosInstance from '@/utils/axiosInstance';

const getBanner = async () => {
    const { data } = await axiosInstance.get(`/client/banners`);

    return data;
};
const BannerService = {
    getBanner,
};

export default BannerService;
