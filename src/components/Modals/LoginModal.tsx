'use client';
import { useRef, useState } from 'react';
import { FaUserAlt, FaTimes, FaLock, FaEyeSlash, FaEye, FaSignOutAlt } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { Modal } from '@mui/material';
import FirebaseService from '@/services/FirebaseService';
import AuthService from '@/services/AuthService';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { create } from 'zustand';
import { clearUser, setUser } from '@/redux/features/authSlice';
import { useDispatch } from 'react-redux';
import UserService from '@/services/UserService';
import useOutsideClickHandler from '@/hooks/useOnClickOutside';
import { isHalfWidth } from '@/utils/validate';
import GoogleIcon from '../Icons/GoogleIcon';
import AppleIcon from '../Icons/AppleIcon';
import { removeAllTokens, setTokens } from '@/utils/auth';
import { useRegister } from './RegisterModal';
import { useForgot } from './ForgotPassModal';
import Link from 'next/link';
import { useAppSelector } from '@/redux/store';
import { formatNumber } from '@/utils/common';
import { Button } from 'antd';
import { DEFAULT_AVATAR } from '@/constants/user';
import { getPlanName } from '@/utils/getPlan';
import { signOut } from 'firebase/auth';
import { auth } from '@/firebase/config';

interface State {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

export const useLogin = create<State>((set) => ({
    isOpen: false,
    close: () => set({ isOpen: false }),
    open: () => set({ isOpen: true }),
}));

type LoginModalProps = {
    setIsLoginOpen: (value: boolean) => void;
};

const LoginModal: React.FC<LoginModalProps> = ({ setIsLoginOpen }) => {
    const openDrawerRef = useRef<HTMLDivElement>(null);
    const dispatch = useDispatch();
    const { close, isOpen } = useLogin();
    const [hidden, setHidden] = useState<boolean>(true);
    const { open: openRegister } = useRegister();
    const { open: openForgot } = useForgot();
    const user = useAppSelector((state) => state.authReducer.user);
    const cube = useAppSelector((state) => state.cubeReducer.cube);

    const schema = z
        .object({
            email: z
                .string({ message: '必ずメールアドレスを入力してください' })
                .min(1, '必ずメールアドレスを入力してください')
                .email('有効なメールアドレスではありません'),
            password: z.string().min(6, '6文字以上で入力してください'),
        })
        .refine(
            (data) => {
                const isValid = data.password.split('').every(isHalfWidth);
                if (isValid) {
                    return true;
                }
                return false;
            },
            {
                message: '半角文字で入力してください',
                path: ['password'],
            }
        )
        .refine(
            (data) => {
                const isValid = data.email.split('').every(isHalfWidth);
                if (isValid) {
                    return true;
                }
                return false;
            },
            {
                message: '半角文字で入力してください',
                path: ['email'],
            }
        );

    interface FormValues {
        email: string;
        password: string;
    }

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
        reset,
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
    });

    const handleLoginSocial = async (type: string) => {
        let result = null;
        try {
            switch (type) {
                case 'apple':
                    result = await FirebaseService.appleLogin();
                    break;
                case 'facebook':
                    result = await FirebaseService.facebookLogin();
                    break;
                case 'google':
                    result = await FirebaseService.googleLogin();
                    break;
                default:
            }
            if (result) {
                const loginData: any = result.user;
                await AuthService.refreshToken(loginData?.stsTokenManager?.refreshToken).then(async ({ data }) => {
                    const config = {
                        headers: {
                            Authorization: `Bearer ${data?.accessToken}`,
                        },
                    };
                    const userInfo = await UserService.getUserData(config);
                    dispatch(setUser(userInfo));
                    setTokens(data?.accessToken, loginData?.stsTokenManager?.refreshToken, data?.customToken);
                    setIsLoginOpen(false);
                    close();
                });
            }
        } catch (e) {
            console.error('エラー!');
        }
    };

    const mailLogin = async (mail: string, password: string) => {
        await FirebaseService.mailLogin(mail, password)
            .then(async (result) => {
                const loginData: any = result.user;
                await AuthService.refreshToken(loginData?.stsTokenManager?.refreshToken).then(async ({ data }) => {
                    const config = {
                        headers: {
                            Authorization: `Bearer ${data?.accessToken}`,
                        },
                    };
                    const userInfo = await UserService.getUserData(config);
                    dispatch(setUser(userInfo));
                    setTokens(data?.accessToken, loginData?.stsTokenManager?.refreshToken, data?.customToken);
                    setIsLoginOpen(false);
                    close();
                });
            })
            .catch((err) => {
                if (
                    err &&
                    ['The password is invalid', 'FirebaseError: Firebase: Error (auth/wrong-password).'].includes(
                        err.toString()
                    )
                ) {
                    setError('password', { type: 'manual', message: 'パスワードは間違いです。' });
                }
                if (err && err.toString().includes('user-not-found')) {
                    setError('email', { type: 'manual', message: 'メールアドレスは誤りがあります。' });
                }
                if (err && err.toString().includes('invalid-email')) {
                    setError('email', { type: 'manual', message: '電子メール アドレスが無効です。' });
                }
                if (err && err.toString().includes('auth/too-many-requests')) {
                    setError('password', { type: 'manual', message: 'パスワードは間違いです。' });
                }
                if (err && err.toString().includes('auth/user-disabled')) {
                    setError('email', { type: 'manual', message: 'このアカウントは無効になっています。' });
                }
            });
    };
    const closeModal = () => {
        reset();
        close();
        setIsLoginOpen(false);
    };
    useOutsideClickHandler(openDrawerRef, () => {
        closeModal();
    });

    const handleLogout = async () => {
        await AuthService.logout().then(() => {
            signOut(auth);
            dispatch(clearUser());
            removeAllTokens();
            setIsLoginOpen(false);
            close();
        });
    };

    return (
        <div>
            {user && isOpen ? (
                <div
                    ref={openDrawerRef}
                    className="bg-[#7f7f7f] p-4 fixed lg:right-[0px] right-[7px] lg:top-[50px] top-[48px] z-[51]"
                >
                    <div className="w-[211px]">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <div className="text-sm font-bold text-white">
                                    {getPlanName(user?.customClaims?.plan)}
                                </div>
                                <div className="text-xs text-white flex mt-2 font-bold">
                                    <img
                                        src="/img/cube-icon.png"
                                        alt=""
                                        className="w-4 mr-1 object-contain -mt-[3px]"
                                    />
                                    <div className="m-auto">{formatNumber(cube)} エネキューブ</div>
                                </div>
                            </div>
                            <Link
                                href={`/u/${user?.uid}`}
                                onClick={() => {
                                    close();
                                    setIsLoginOpen(false);
                                }}
                            >
                                <img
                                    alt="Profile picture of a person"
                                    className="rounded-full w-10 h-10 border-[2px] border-[solid] border-[white]"
                                    height="40"
                                    src={user?.photoURL || DEFAULT_AVATAR}
                                    width="40"
                                />
                            </Link>
                        </div>

                        <div className="space-y-2">
                            <div className="flex space-x-2">
                                <Link
                                    href="/purchase"
                                    onClick={() => {
                                        close();
                                        setIsLoginOpen(false);
                                    }}
                                >
                                    <Button className="flex-1 bg-[#ededed] rounded-[15px] text-black font-bold">
                                        エネキューブ補充
                                    </Button>
                                </Link>
                            </div>
                            <div className="text-sm space-y-1">
                                <Link
                                    href={`/u/${user?.uid}`}
                                    onClick={() => {
                                        close();
                                        setIsLoginOpen(false);
                                    }}
                                    className="block hover:bg-[#424242] text-white hover:pl-3 px-1 py-2 rounded-md font-bold"
                                >
                                    プロフィール
                                </Link>
                                <Link
                                    href={'/history'}
                                    onClick={() => {
                                        close();
                                        setIsLoginOpen(false);
                                    }}
                                    className="block hover:bg-[#424242] text-white hover:pl-3 px-1 py-2 rounded-md font-bold"
                                >
                                    キューブ消費履歴
                                </Link>
                                <Link
                                    href={'/inquiry'}
                                    onClick={() => {
                                        close();
                                        setIsLoginOpen(false);
                                    }}
                                    className="block text-white hover:bg-[#424242] hover:pl-3 px-1 py-2 rounded-md font-bold"
                                >
                                    お問い合わせ
                                </Link>
                                <Link
                                    href={''}
                                    onClick={handleLogout}
                                    className="text-white hover:bg-[#424242] hover:pl-3 px-1 py-2 rounded-md flex font-bold"
                                >
                                    <FaSignOutAlt className="text-white mr-2 mt-[3px]" /> <span>ログアウト</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <Modal
                    open={isOpen}
                    onClose={closeModal}
                    aria-labelledby="parent-modal-title"
                    aria-describedby="parent-modal-description"
                    className="flex justify-center items-center"
                >
                    <div className="flex flex-row border-none rounded-[10px] bg-[white]  p-4">
                        <div className=" flex-1 col-2  min-w-[350px] max-w-[500px] ml-7 mb-3">
                            <div className="flex flex-col ">
                                <p className="text-black text-4xl font-bold flex justify-center items-center mt-3">
                                    ログイン
                                </p>
                                <p className="flex justify-center items-center mt-1 text-[#7A7A7A]">
                                    メールアドレスでログインする
                                </p>
                                <p className="flex justify-center items-center font-bold mt-1">
                                    SNSアカウントを使用してログイン
                                </p>
                                <div className="flex flex-row gap-x-4 justify-around items-center mt-3 mb-4 ">
                                    <button
                                        className="bg-[#DDDADA] flex-1 h-[37px] text-center rounded-[10px] flex items-center justify-center"
                                        onClick={() => handleLoginSocial('google')}
                                    >
                                        <GoogleIcon />
                                    </button>
                                    {/* <button
                                        className="bg-[#1877F2] flex-1 h-[37px] text-center rounded-[10px] flex items-center justify-center"
                                        onClick={() => handleLoginSocial('facebook')}
                                    >
                                        <FacebookIcon />
                                    </button> */}
                                    <button
                                        className="bg-[#000000] flex-1 h-[37px] text-center rounded-[10px] flex items-center justify-center"
                                        onClick={() => handleLoginSocial('apple')}
                                    >
                                        <AppleIcon />
                                    </button>
                                </div>

                                <form
                                    className="flex flex-col  mt-2"
                                    onSubmit={handleSubmit((data) => {
                                        mailLogin(data.email, data.password);
                                    })}
                                >
                                    {/* Các trường nhập thông tin */}
                                    <div
                                        style={{
                                            position: 'relative',
                                            display: 'flex',
                                            alignItems: 'center',
                                            border: errors.email ? '1px solid #FF3333' : '1px solid #E2E2E2',
                                            borderRadius: 5,
                                        }}
                                    >
                                        <FaUserAlt className="m-3 text-[#7A7A7A]" />
                                        <input
                                            className="flex-auto"
                                            {...register('email')}
                                            style={{
                                                outline: 'none',
                                            }}
                                            type="email"
                                            placeholder="メールアドレス"
                                        />
                                    </div>

                                    {errors.email && <p style={{ color: '#f02849' }}>{errors.email.message}</p>}

                                    <div
                                        className="mt-3"
                                        style={{
                                            position: 'relative',
                                            display: 'flex',
                                            alignItems: 'center',
                                            border: errors.password ? '1px solid #FF3333' : '1px solid #E2E2E2',
                                            borderRadius: 5,
                                        }}
                                    >
                                        <FaLock className="m-2 text-[#7A7A7A]" />
                                        <input
                                            className="flex-auto"
                                            {...register('password')}
                                            style={{ outline: 'none' }}
                                            type={!hidden ? 'text' : 'password'}
                                            placeholder="パスワード"
                                        />
                                        {hidden ? (
                                            <FaEyeSlash
                                                className="m-3 text-[#7A7A7A]"
                                                onClick={() => setHidden(false)}
                                            />
                                        ) : (
                                            <FaEye className="m-3 text-[#7A7A7A]" onClick={() => setHidden(true)} />
                                        )}
                                    </div>

                                    {errors.password && <p style={{ color: '#f02849' }}>{errors.password.message}</p>}
                                    <button className="mt-3 font-bold bg-[#3E72DE] p-2 text-white rounded-[30px] hover:bg-[#5184EE]">
                                        ログイン
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            closeModal();
                                            openForgot();
                                        }}
                                        className="mt-3"
                                    >
                                        パスワードを忘れた場合
                                    </button>
                                    <button
                                        className="mt-3 font-bold p-2 bg-white hover:bg-[#F3F4F6]"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            closeModal();
                                            openRegister();
                                        }}
                                        style={{
                                            color: '#3E72DE',
                                            borderRadius: 30,
                                            border: '1px solid #3E72DE',
                                        }}
                                    >
                                        新規会員登録
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div>
                            <button className="flex justify-center items-center w-[30px] h-[30px]" onClick={closeModal}>
                                <FaTimes className="font-thin" />
                            </button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};
export default LoginModal;
