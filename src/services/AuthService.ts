import { AUTH } from '@/constants/auth';
import axiosInstance from '@/utils/axiosInstance';

export interface SocialParams {
    email: string;
    uid: string;
    displayName: string;
    photoURL: string;
}

interface IRegisterAccount {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    code: string;
}

export const signinSocial = async (payload: SocialParams) => {
    return await axiosInstance.post(`/signup`, payload);
};

export const register = async (mail: string) => {
    const encodedEmail = encodeURIComponent(mail);
    await axiosInstance.post(`/v2/signup`, {
        email: mail,
        redirectUrl: `${process.env.NEXT_PUBLIC_ROIDEMIA_URL}/register/account?email=${encodedEmail}`,
        auth: AUTH.roidemia,
    });
};

const registerAccount = async ({ email, password, firstName, lastName, code }: IRegisterAccount) => {
    const data = await axiosInstance.post('/v2/signup-new', {
        email,
        password,
        firstName,
        lastName,
        code,
    });
    return data.data;
};

export const deleteAccount = async () => {
    await axiosInstance.delete(`/v2/account/delete`);
};

export const forgotPassword = async (mail: string) => {
    await axiosInstance.post(`/v2/forgot-password`, {
        email: mail,
        redirectUrl: `${process.env.NEXT_PUBLIC_ROIDEMIA_URL}/password-reset`,
        auth: AUTH.roidemia,
    });
};

export const resetPassword = async (mail: string, code: string, password: string) => {
    await axiosInstance.post(`/v2/reset-password`, {
        email: mail,
        code,
        password,
    });
};

export const changeDisplayName = async (name: string) => {
    return await axiosInstance.post(`/v2/mobile/change-account-info`, {
        nickname: name,
    });
};

export const logout = async () => {
    const { data } = await axiosInstance.post(`/v2/logout`);
    return data;
};

export const refreshToken = async (refreshToken: string) => {
    const data = await axiosInstance.post(`/v2/refresh`, {
        refresh_token: refreshToken,
    });
    return data;
};

const AuthService = {
    signinSocial,
    register,
    deleteAccount,
    forgotPassword,
    changeDisplayName,
    logout,
    refreshToken,
    resetPassword,
    registerAccount,
};

export default AuthService;
