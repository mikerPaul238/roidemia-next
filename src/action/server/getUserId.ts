import { COOKIE_XROID_USER_ID_KEY } from '@/constants';
import { uuid } from '@/utils/common';
import { cookies } from 'next/headers';

export default function getUserId() {
    return cookies().get(COOKIE_XROID_USER_ID_KEY)?.value || uuid();
}
