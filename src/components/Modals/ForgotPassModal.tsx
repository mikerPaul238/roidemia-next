'use client';
import { useRef, useState } from 'react';
import { FaUserAlt, FaTimes } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { Modal } from '@mui/material';
import AuthService from '@/services/AuthService';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { create } from 'zustand';
import useOutsideClickHandler from '@/hooks/useOnClickOutside';
import { isHalfWidth } from '@/utils/validate';
import { useLogin } from './LoginModal';

interface State {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

export const useForgot = create<State>((set) => ({
    isOpen: false,
    close: () => set({ isOpen: false }),
    open: () => set({ isOpen: true }),
}));

const ForgotModal = () => {
    const openDrawerRef = useRef<HTMLDivElement>(null);
    const { close, isOpen } = useForgot();
    const { open: openLogin } = useLogin();
    const [sendmail, setSendmail] = useState<boolean>(false);

    const schema = z
        .object({
            email: z
                .string({ message: '必ずメールアドレスを入力してください' })
                .min(1, '必ずメールアドレスを入力してください')
                .email('有効なメールアドレスではありません'),
        })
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
        clearErrors,
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
    });

    const forgotPassword = async (mail: string) => {
        if (!mail) {
            setError('email', { type: 'manual', message: '必ずメールアドレスを入力してください' });
            return;
        }
        try {
            await AuthService.forgotPassword(mail);
            setSendmail(true);
            clearErrors();
        } catch (error) {
            setSendmail(false);
            // @ts-ignore
            setError('email', { type: 'manual', message: error?.response?.data?.message || 'エラー!' });
        }
    };

    const closeModal = () => {
        reset();
        close();
        setSendmail(false);
    };

    useOutsideClickHandler(openDrawerRef, () => {
        closeModal();
    });

    return (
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
                            パスワード再設定
                        </p>

                        <form
                            className="flex flex-col  mt-3"
                            onSubmit={handleSubmit((data) => {
                                forgotPassword(data.email);
                            })}
                        >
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
                            {sendmail && (
                                <p
                                    className="flex justify-center items-center mt-2 text-green-600 text-xs"
                                >
                                    上記のメールアドレスに登録情報入力フォームを送信します。
                                </p>
                            )}
                            <button
                                disabled={sendmail}
                                className="mt-3 font-bold bg-[#3E72DE] p-2 text-white rounded-[30px] hover:bg-[#5184EE]"
                            >
                                再設定メールを送信
                            </button>

                            <button
                                className="mt-5 font-bold p-2 bg-white hover:bg-[#F3F4F6]"
                                onClick={(e) => {
                                    e.preventDefault();
                                    closeModal();
                                    openLogin();
                                }}
                                style={{
                                    color: '#3E72DE',
                                    borderRadius: 30,
                                    border: '1px solid #3E72DE',
                                }}
                            >
                                ログイン画面に戻る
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
    );
};
export default ForgotModal;
