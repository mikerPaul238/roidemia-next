import { USERNAME_DEFAULT, COOKIE_XROID_USERNAME_KEY } from '@/constants';
import { cookies } from 'next/headers';

export default function getUsername() {
    return cookies().get(COOKIE_XROID_USERNAME_KEY)?.value || USERNAME_DEFAULT;
}
