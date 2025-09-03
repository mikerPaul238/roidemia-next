import dynamic from 'next/dynamic';
import { FC } from 'react';

const ContentProfileList = dynamic(() => import('@/components/User/ContenProfileList'), {
    ssr: false,
});
const ProfileUser = dynamic(() => import('@/components/User/ProfileUser'), {
    ssr: false,
});
interface UserProfileProps {
    params: {
        nickname: string;
    };
}

const UserProfilePage: FC<UserProfileProps> = async ({ params }) => {
    return (
        <>
            <ProfileUser nickname={params.nickname} />
            <ContentProfileList nickname={params.nickname} />
        </>
    );
};

export default UserProfilePage;
