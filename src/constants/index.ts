export const NO_IMAGE_URL = '/img/no-image.png';
export const NO_AVATAR_URL = '/img/avatar-default.png';
export const NO_COVER_IMAGE = '/img/no-cover-image.png';
export const USERNAME_DEFAULT = 'ユーザー';
export const PREFIX_WEB_KEY = 'web_id_';
export const STRIPE_CALLBACK_URL = 'x_stripe_callback_url';

const NEXT_PUBLIC_APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;
export const NEXT_PUBLIC_STUDIO_XROID_URL = process.env.NEXT_PUBLIC_STUDIO_XROID_URL ?? '';
export const COOKIE_XROID_ACCESS_TOKEN_KEY = `x_${NEXT_PUBLIC_APP_ENV}_access_token`;
export const COOKIE_XROID_REFRESH_TOKEN_KEY = `x_${NEXT_PUBLIC_APP_ENV}_refresh_token`;
export const COOKIE_XROID_CUSTOM_TOKEN_KEY = `x_${NEXT_PUBLIC_APP_ENV}_custom_token`;
export const COOKIE_XROID_USER_ID_KEY = `x_${NEXT_PUBLIC_APP_ENV}_uid`;
export const COOKIE_XROID_USERNAME_KEY = `x_${NEXT_PUBLIC_APP_ENV}_uname`;
