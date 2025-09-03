'use client';
import 'regenerator-runtime/runtime';
import {
    COOKIE_XROID_ACCESS_TOKEN_KEY,
    COOKIE_XROID_CUSTOM_TOKEN_KEY,
    COOKIE_XROID_USER_ID_KEY,
    COOKIE_XROID_USERNAME_KEY,
    PREFIX_WEB_KEY,
    USERNAME_DEFAULT,
} from '@/constants';
import { auth } from '@/firebase/config';
import { setUser } from '@/redux/features/authSlice';
import { setCube } from '@/redux/features/cubeSlice';
import AuthService from '@/services/AuthService';
import PurchaseService from '@/services/PurchaseService';
import UserServices from '@/services/UserService';
import { removeAllTokens, setTokens } from '@/utils/auth';
import { uuid } from '@/utils/common';
import { deleteCookie, getCookie, setCookie } from 'cookies-next';
import { onAuthStateChanged, signInWithCustomToken } from 'firebase/auth';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { usePathname } from 'next/navigation';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const dispatch = useDispatch();
    const pathname = usePathname();

    useEffect(() => {
        if (!getCookie(COOKIE_XROID_USER_ID_KEY)) setCookie(COOKIE_XROID_USER_ID_KEY, uuid());
    }, [getCookie(COOKIE_XROID_USER_ID_KEY)]);

    useEffect(() => {
        if (!getCookie(COOKIE_XROID_USERNAME_KEY)) setCookie(COOKIE_XROID_USERNAME_KEY, USERNAME_DEFAULT);
    }, [getCookie(COOKIE_XROID_USERNAME_KEY)]);

    onAuthStateChanged(auth, async (user) => {
        try {
            if (user) {
                const refreshToken = user.refreshToken;

                const { data: tokenList } = await AuthService.refreshToken(refreshToken);

                setTokens(tokenList.accessToken, refreshToken, tokenList.customToken);

                const token = await tokenList.accessToken;
                if (token) {
                    setCookie(COOKIE_XROID_ACCESS_TOKEN_KEY, token);
                    const config = {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    };
                    const userInfo = await UserServices.getUserData(config);
                    const energyCube = await PurchaseService.energyCube(userInfo.uid);
                    userInfo.displayName = userInfo.displayName || '';

                    if (getCookie(COOKIE_XROID_USER_ID_KEY)?.includes(PREFIX_WEB_KEY)) {
                        await UserServices.syncData(getCookie(COOKIE_XROID_USER_ID_KEY) as string, userInfo.uid);
                    }

                    setCookie(COOKIE_XROID_USER_ID_KEY, userInfo.uid);
                    setCookie(COOKIE_XROID_USERNAME_KEY, userInfo.displayName);
                    dispatch(setUser(userInfo));
                    dispatch(setCube(energyCube));
                }
            }

            if (!user && getCookie(COOKIE_XROID_CUSTOM_TOKEN_KEY)) {
                signInWithCustomToken(auth, getCookie(COOKIE_XROID_CUSTOM_TOKEN_KEY) as string)
                    .then((userCredential) => {
                        // Signed in
                        // const user = userCredential.user;
                        // console.log('user', user);
                        // ...
                    })
                    .catch((error) => {
                        deleteCookie(COOKIE_XROID_CUSTOM_TOKEN_KEY);
                    });
            }

            if (
                !user &&
                getCookie(COOKIE_XROID_USER_ID_KEY) &&
                !getCookie(COOKIE_XROID_USER_ID_KEY)?.includes(PREFIX_WEB_KEY)
            ) {
                setCookie(COOKIE_XROID_USER_ID_KEY, uuid());
                setCookie(COOKIE_XROID_USERNAME_KEY, USERNAME_DEFAULT);
            }
        } catch (error) {
            await AuthService.logout();
            removeAllTokens();
        }
    });

    return children;
}
