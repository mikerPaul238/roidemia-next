'use client';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input, Button } from 'antd';
import BlankLayout from '../../../components/Layout/BlankLayout';
import AuthService from '@/services/AuthService';
import toast from 'react-hot-toast';
import { AUTH } from '@/constants/auth';
import AuthLayout from '@/components/Auth/AuthLayout';
import cn from '@/utils/cn';

const passwordSchema = z
    .object({
        password: z.string({ message: 'パスワードを入力してください' }),
        confirmPassword: z.string({ message: 'パスワードを入力してください' }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'パスワードが一致しません',
        path: ['confirmPassword'],
    });

type PasswordFormData = z.infer<typeof passwordSchema>;

export default function PasswordResetPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const email = searchParams.get('email') || '';
    const code = searchParams.get('code') || '';
    const auth = searchParams.get('auth') || '';
    const [isLoading, setIsLoading] = React.useState<boolean>(false);

    const {
        handleSubmit,
        formState: { errors },
        watch,
        setValue,
    } = useForm<PasswordFormData>({
        resolver: zodResolver(passwordSchema),
    });

    const { confirmPassword, password } = watch();

    const onSubmit = async (data: PasswordFormData) => {
        setIsLoading(true);
        try {
            await AuthService.resetPassword(email, code, data.password);
            router.push(
                auth === AUTH.xroid
                    ? `${process.env.NEXT_PUBLIC_STUDIO_XROID_URL}/auth/login` || '/'
                    : process.env.NEXT_PUBLIC_ROIDEMIA_URL || '/'
            );
        } catch (error) {
            toast.error('システムエラーが発生した。');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <AuthLayout title="パスワード再設定">
                <div className="flex items-center justify-center w-[400px]">
                    <div className="flex flex-col gap-y-4">
                        <div className="grid grid-cols-3 gap-x-4 gap-y-4">
                            <div className="flex flex-col col-span-2 gap-y-[2px] w-[400px]">
                                <label
                                    htmlFor="password"
                                    className={cn('text-[13px] text-black/40', {
                                        'text-error': errors.password,
                                    })}
                                >
                                    新しいパスワード
                                </label>
                                <Input.Password
                                    size="large"
                                    id="password"
                                    value={password}
                                    onChange={(e) => setValue('password', e.target.value)}
                                    className={cn('bg-transparent')}
                                    status={!!errors.password ? 'error' : ''}
                                />

                                {errors.password && <span className="x-error">{errors.password.message}</span>}
                            </div>

                            <div className="flex flex-col col-span-2 gap-y-[2px] w-[400px]">
                                <label
                                    htmlFor="confirmPassword"
                                    className={cn('text-[13px] text-black/40', {
                                        'text-error': errors.confirmPassword,
                                    })}
                                >
                                    新しいパスワード（確認用）
                                </label>
                                <Input.Password
                                    size="large"
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setValue('confirmPassword', e.target.value)}
                                    className={cn('bg-transparent')}
                                    status={!!errors.confirmPassword ? 'error' : ''}
                                />
                                {errors.confirmPassword && (
                                    <span className="x-error">{errors.confirmPassword.message}</span>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-center gap-x-5">
                            <Button disabled={isLoading} onClick={handleSubmit(onSubmit)} type="primary">
                                送信
                            </Button>
                        </div>
                    </div>
                </div>
            </AuthLayout>
        </>
    );
}

PasswordResetPage.getLayout = (page: React.ReactNode) => <BlankLayout>{page}</BlankLayout>;
