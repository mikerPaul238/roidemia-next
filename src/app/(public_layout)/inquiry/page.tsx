import Inquiry from '@/components/Inquiry/index';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'お問い合わせ',
};

const InquiryPage = () => {
    return (
        <>
            <Inquiry />
        </>
    );
};

export default InquiryPage;
