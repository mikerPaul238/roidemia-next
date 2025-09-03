import { FirebaseError } from '@firebase/util';
import {
    FacebookAuthProvider,
    GoogleAuthProvider,
    OAuthProvider,
    User,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    createUserWithEmailAndPassword,
    deleteUser,
} from 'firebase/auth';

import { auth } from '@/firebase/config';

export const facebookLogin = async () => {
    const provider = new FacebookAuthProvider();
    return await signInWithPopup(auth, provider);
};

export const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    return await signInWithPopup(auth, provider);
};

export const appleLogin = async () => {
    const provider = new OAuthProvider('apple.com');
    return await signInWithPopup(auth, provider);
};

export const mailLogin = async (mail: string, password: string) => {
    return await signInWithEmailAndPassword(auth, mail, password);
};

export const logout = async () => {
    return await signOut(auth);
};

export const initFirebaseAuth = (): Promise<User | null> => {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            resolve(user);
            unsubscribe();
        });
    });
};

export const getToken = async (): Promise<string> => {
    const user = await initFirebaseAuth();
    if (user) {
        const token = await user.getIdToken();
        return token;
    }
    return '';
};

export const register = async (mail: string, password: string) => {
    if (!mail || !password) {
        return false;
    }
    try {
        return await createUserWithEmailAndPassword(auth, mail, password);
    } catch (e) {
        if (e instanceof FirebaseError) {
            console.log(e.code);
        }
        return false;
    }
};

export const deleteAccount = async () => {
    return await deleteUser(auth.currentUser!);
};

const refreshToken = async (refreshToken: string) => {
    const res = await fetch(
        `https://securetoken.googleapis.com/v1/token?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`,
        {
            method: 'POST',
            body: JSON.stringify({
                grant_type: 'refresh_token',
                refreshToken,
            }),
        }
    );

    const { id_token } = await res.json();

    return id_token;
};

const FirebaseService = {
    facebookLogin,
    googleLogin,
    appleLogin,
    mailLogin,
    logout,
    initFirebaseAuth,
    getToken,
    deleteAccount,
    register,
    refreshToken,
};

export default FirebaseService;
