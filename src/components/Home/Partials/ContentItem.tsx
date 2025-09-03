import { FC, useMemo } from 'react';
import { Content } from '@/types/content';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { NO_IMAGE_URL } from '@/constants';
import { DEFAULT_AVATAR } from '@/constants/user';

interface Item extends Content {
    isEneColor?: boolean;
}

interface ContentItemProps {
    item: Item;
}
const ContentItem: FC<ContentItemProps> = ({ item }) => {
    const router = useRouter();

    const href = useMemo(() => {
        if (item?.isEneColor) {
            return '/enecolor';
        }

        if (item?.author?.studioId) return `/u/${item?.author?.studioId}/c/${item.id}`;
        return `/u/${item?.userId}/c/${item.id}`;
    }, [item]);

    const handleProfile = (event: any) => {
        if (item?.isEneColor) {
            return;
        }

        event.preventDefault();
        if (item?.author?.studioId) return router.push(`/u/${item?.author?.studioId}`);
        return router.push(`/u/${item?.userId}`);
    };

    return (
        <Link
            href={href}
            className="flex flex-col items-center min-w-[170px] col-span-1 rounded-md overflow-hidden cursor-pointer bg-[#646464] lg:h-fit"
        >
            <div className="relative lg:w-full aspect-[9/13] overflow-hidden">
                <Image
                    height={300}
                    width={200}
                    className="h-full w-full object-cover"
                    src={item?.thumbnail! || NO_IMAGE_URL}
                    alt=""
                />
            </div>
            <div className="flex w-full flex-col p-4 text-white lg:h-[110px]">
                {item?.title && <span className="font-bold line-clamp-2">{item?.title}</span>}
                <div className="flex items-center gap-x-[5px] mt-[5px]" onClick={handleProfile}>
                    <Image
                        src={item?.author?.avatar ?? DEFAULT_AVATAR}
                        alt="avatar"
                        width={30}
                        height={30}
                        className="w-7 h-7 rounded-full object-cover"
                    />
                    <span className="text-sm flex-1 line-clamp-1">
                        {item?.author?.studioName ?? item?.author?.authorName}
                    </span>
                </div>
                {!item?.isEneColor && <span className="text-xs mt-1">Chapter: {item?.chapterCount ?? 0}</span>}
            </div>
        </Link>
    );
};

export default ContentItem;
