import { auth } from '@/firebase/config';
import axios, { AxiosError } from 'axios';

/**
 * Axiosのカスタムインスタンスを生成 / Create custom Axios Instance
 * @returns axios instance
 */
const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_MENTOROID,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

/**
 * APIリクエストにアクセストークンを付与 / Set an access token in the API request.
 */
axiosInstance.interceptors.request.use(
    async (config) => {
        if (typeof window !== 'undefined') {
            const token = await auth.currentUser?.getIdToken();

            if (token) {
                config.headers['Authorization'] = `Bearer ${token}`;
            }
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * 認証切れだった場合、新しいアクセストークンを取得 / Set a new access token when authentication has expired.
 */
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        console.log('SERVER ERROR:', error.message);
        return Promise.reject(error);
    }
);

export default axiosInstance;

export type ErrorType<Error> = AxiosError<Error>;
