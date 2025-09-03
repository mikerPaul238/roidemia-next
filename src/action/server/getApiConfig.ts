import { COOKIE_XROID_ACCESS_TOKEN_KEY } from '@/constants';
import { cookies } from 'next/headers';

export default function getApiConfig() {
    const token = cookies().get(COOKIE_XROID_ACCESS_TOKEN_KEY)?.value;
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    return config;
}
