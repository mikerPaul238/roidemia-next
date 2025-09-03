import axiosInstance from '../utils/axiosInstance';

interface Params {
    priceId: string;
    userId: string;
    packageId: string;
    callbackUrl: string;
}

const checkout = async (payload: Params) => {
    const { data } = await axiosInstance.post('/client/stripe/create-checkout-session', payload);
    return data.data.url;
};

const StripeService = {
    checkout,
};

export default StripeService;
