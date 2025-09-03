'use client';
import React from 'react';
import Image from 'next/image';
import { NO_AVATAR_URL, NO_COVER_IMAGE } from '@/constants';
import { useAppSelector } from '@/redux/store';
import UserService from '@/services/UserService';
import { FollowCountResponse, IUser } from '@/types/user';
import classNames from 'classnames';

interface ProfileUser {
    nickname: string;
}

// eslint-disable-next-line react/display-name
const ProfileUser: React.FC<ProfileUser> = React.memo(({ nickname }) => {
    const [data, setData] = React.useState<FollowCountResponse>();
    const user = useAppSelector((state) => state.authReducer.user) || ({} as IUser);
    const [isExpanded, setIsExpanded] = React.useState(false);

    const toggleDescription = () => {
        setIsExpanded(!isExpanded);
    };

    React.useEffect(() => {
        const fetchFollowCounts = async () => {
            let result: FollowCountResponse | undefined;
            try {
                if (nickname) {
                    result = await UserService.getFollowCountsByNickname(nickname);
                }
            } catch (error) {
                console.error('Error fetching follow counts: ', error);
                result = {
                    chapterCount: 0,
                    followerCount: 0,
                    followingCount: 0,
                    hasFollowed: false,
                    information: {
                        avatar: '',
                        id: '',
                        userId: '',
                        coverImage: '',
                        introduction: '',
                        name: '',
                    },
                };
            } finally {
                if (result) {
                    setData(result);
                }
            }
        };

        fetchFollowCounts();
    }, [nickname]);

    const handlerFollow = async () => {
        try {
            if (nickname && user?.uid) {
                await UserService.followUser(nickname);

                setData((prevData) => {
                    if (prevData) {
                        const newHasFollowed = !prevData.hasFollowed;
                        const newFollowerCount = newHasFollowed
                            ? prevData.followerCount + 1
                            : prevData.followerCount - 1;

                        return {
                            ...prevData,
                            hasFollowed: newHasFollowed,
                            followerCount: newFollowerCount,
                        };
                    }
                    return prevData;
                });
            }
        } catch (error) {
            console.error('Error following/unfollowing user: ', error);
        }
    };

    return (
        <>
            <div className="relative">
                <Image
                    alt="背景画像"
                    className="w-full h-48 object-cover"
                    height="300"
                    src={data?.information?.coverImage || NO_COVER_IMAGE}
                    width="1200"
                />
                <div className="absolute -bottom-[16px]  md:bottom-0 left-[3%] lg:left-[6%] transform translate-y-1/2 ">
                    <Image
                        alt="プロフィール画像"
                        className="w-[160px] h-[160px] rounded-full border-4 border-gray-800"
                        height="160"
                        src={data?.information?.avatar || NO_AVATAR_URL}
                        width="160"
                    />
                    {user?.uid && nickname !== user.uid && (
                        <div className="pt-[16px] pl-[19px] block md:hidden">
                            <button
                                className={classNames(
                                    'ml-auto px-4 py-2 rounded-[11px] w-[130px] text-[black] font-bold',
                                    {
                                        'bg-white !text-[#ff9281]': !data?.hasFollowed,
                                        'bg-[#ff9281] text-white': data?.hasFollowed,
                                    }
                                )}
                                onClick={handlerFollow}
                            >
                                {data?.hasFollowed ? 'フォロー中' : 'フォロー'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
            <div className="max-w-5xl mx-auto p-4 mt-16">
                <div className="ml-[125px] lg:ml-40 flex justify-between -mt-[60px] flex-col md:flex-row">
                    <div className="ml-[60px] max-w-[530px] pr-[10px]">
                        <h2 className="text-xl sm:text-2xl font-bold text-[#f67561]">{data?.information?.name}</h2>
                        <div>
                            <p
                                className={`text-xs sm:text-sm text-[white] font-bold ${isExpanded ? '' : 'line-clamp-3'}`}
                                onClick={toggleDescription}
                            >
                                {data?.information?.introduction}
                            </p>
                        </div>
                        <div className="mt-2 hidden md:block">
                            <div className="flex flex-col sm:flex-row gap-[20px] font-bold">
                                <span className="text-sm">
                                    <span className="text-[#f67561] font-bold">{data?.chapterCount || 0} </span>
                                    <span className="text-gray-400"> シナリオ</span>
                                </span>
                                <span className="text-sm">
                                    <span className="text-[#f67561] font-bold">{data?.followingCount || 0} </span>
                                    <span className="text-gray-400"> フォロー</span>
                                </span>
                                <span className="text-sm">
                                    <span className="text-[#f67561] font-bold">{data?.followerCount || 0} </span>
                                    <span className="text-gray-400"> フォロワー</span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 md:mt-0 hidden md:block">
                        {user?.uid && nickname !== user.uid && (
                            <button
                                className={classNames(
                                    'ml-auto px-4 py-2 rounded-[11px] w-[130px] text-[black] font-bold',
                                    {
                                        'bg-white !text-[#ff9281]': !data?.hasFollowed,
                                        'bg-[#ff9281] text-white': data?.hasFollowed,
                                    }
                                )}
                                onClick={handlerFollow}
                            >
                                {data?.hasFollowed ? 'フォロー中' : 'フォロー'}
                            </button>
                        )}
                    </div>
                </div>
                <div className="mt-2 md:hidden">
                    <div className="flex flex-row justify-end gap-[18px] font-bold">
                        <span className="text-xs sm:text-sm flex flex-col items-center">
                            <span className="text-[#f67561]">{data?.chapterCount || 0} </span>
                            <span className="text-gray-400"> シナリオ</span>
                        </span>
                        <span className="text-xs sm:text-sm flex flex-col items-center">
                            <span className="text-[#f67561]">{data?.followingCount || 0} </span>
                            <span className="text-gray-400"> フォロー</span>
                        </span>
                        <span className="text-xs sm:text-sm flex flex-col items-center">
                            <span className="text-[#f67561]">{data?.followerCount || 0} </span>
                            <span className="text-gray-400"> フォロワー</span>
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
});

export default ProfileUser;
