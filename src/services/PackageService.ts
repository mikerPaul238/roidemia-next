import axiosInstance from '../utils/axiosInstance';

interface paymentParams {
    deviceId: string;
    packageId: string;
    platform: 'Web' | 'IOS' | 'Android';
    purchaseID: string;
}

const getPackage = async (userId: string) => {
    const { data } = await axiosInstance.get(`/client/packages?userId=${userId}`);
    return data.data;
};

const payment = async (params: paymentParams) => {
    const { data } = await axiosInstance.post('/v2/packages/payment', params);
    return data.data;
};

const PackageService = {
    getPackage,
    payment,
};

export default PackageService;
