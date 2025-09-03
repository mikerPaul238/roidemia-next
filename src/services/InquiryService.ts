import axiosInstance from '@/utils/axiosInstance';

interface Params {
    familyName: string;
    givenName: string;
    email: string;
    type: number;
    reasons: string;
}

const inquiry = async (payload: Params) => {
    const { data } = await axiosInstance.post('/v2/inquiry', payload);

    return data;
};

const InquiryService = {
    inquiry,
};

export default InquiryService;
