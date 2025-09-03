import { deleteCookie, setCookie, getCookie } from 'cookies-next';
import {
    COOKIE_XROID_ACCESS_TOKEN_KEY,
    COOKIE_XROID_CUSTOM_TOKEN_KEY,
    COOKIE_XROID_REFRESH_TOKEN_KEY,
    COOKIE_XROID_USER_ID_KEY,
    COOKIE_XROID_USERNAME_KEY,
} from '@/constants';

const isDev = process.env.NEXT_PUBLIC_APP_ENV === 'development';
const domain = isDev ? 'localhost' : '.xroid.ai';

const options = {
    path: '/',
    domain: domain,
};

export const removeAllTokens = () => {
    deleteCookie(COOKIE_XROID_ACCESS_TOKEN_KEY);
    deleteCookie(COOKIE_XROID_REFRESH_TOKEN_KEY);
    deleteCookie(COOKIE_XROID_CUSTOM_TOKEN_KEY, options);
    deleteCookie(COOKIE_XROID_USER_ID_KEY);
    deleteCookie(COOKIE_XROID_USERNAME_KEY);
};

export const setTokens = async (access_token: string, refresh_token: string, custom_token: string) => {
    try {
        setCookie(COOKIE_XROID_ACCESS_TOKEN_KEY, access_token);
        setCookie(COOKIE_XROID_REFRESH_TOKEN_KEY, refresh_token);
        setCookie(COOKIE_XROID_CUSTOM_TOKEN_KEY, custom_token, options);
    } catch (e) {
        console.log(e);
    }
};
