import Link from 'next/link';

export const CUBE_TRANSACTION_TYPE = {
    purchaseChapter: 'purchaseChapter',
    purchaseAllChapter: 'purchaseAllChapter',
    creatorPayment: 'creatorPayment',
    userPayment: 'userPayment',
    giveCube: 'giveCube',
    receiveCube: 'receiveCube',
    createPayment: 'createPayment',
    stripeCharge: 'stripeCharge',
    donor: 'donor',
    recipient: 'recipient',
};

export const PAY_TYPE = {
    paid: 'paid',
    charged: 'charged',
};

export const getTransactionLabel = (type: string) => {
    switch (type) {
        case CUBE_TRANSACTION_TYPE.purchaseChapter:
            return '購入章';
        case CUBE_TRANSACTION_TYPE.purchaseAllChapter:
            return '購入全章';
        case CUBE_TRANSACTION_TYPE.creatorPayment:
            return 'クリエイター払い';
        case CUBE_TRANSACTION_TYPE.userPayment:
            return 'ユーザー払い';
        case CUBE_TRANSACTION_TYPE.giveCube:
            return 'キューブを与える';
        case CUBE_TRANSACTION_TYPE.receiveCube:
            return '受信キューブ';
        case CUBE_TRANSACTION_TYPE.createPayment:
            return '初回限定プレゼント';
        case CUBE_TRANSACTION_TYPE.stripeCharge:
            return 'チャージ';
        case CUBE_TRANSACTION_TYPE.donor:
        case CUBE_TRANSACTION_TYPE.recipient:
            return '寄付する';
        default:
            return '';
    }
};

export type CubeHistory = {
    id: string;
    createdAt: number;
    actionType: string;
    type: string;
    amount: number;
    chapterId: string;
    contentId: string;
    memo: string | null;
    completionTokenCount: number;
    userId: string;
    authorId: string;
    updatedTotal: number;
    promptTokenCount: number;
    updatedAt: number;
    email?: string;
    provider?: string;
    chapter?: {
        id: string;
        title: string;
    };
    content?: {
        id: string;
        title: string;
    };
    studio?: any;
    user?: any;
    llmModel?: any;
};

export const getTransactionMessage = (record: any, enterprise?: boolean) => {
    switch (record.type) {
        case CUBE_TRANSACTION_TYPE.purchaseChapter:
            return (
                <>
                    「
                    <Link
                        target="_blank"
                        className="text-blue-700"
                        href={`/u/${record?.studio?.studioId ? record?.studio?.studioId : record?.authorId}/c/${record?.contentId}/s/${record?.chapterId}`}
                    >
                        {record?.chapter?.title}
                    </Link>
                    」 で章を購入しました
                </>
            );
        case CUBE_TRANSACTION_TYPE.purchaseAllChapter:
            return (
                <>
                    「
                    <Link
                        target="_blank"
                        className="text-blue-700"
                        href={`/u/${record?.studio?.studioId ? record?.studio?.studioId : record?.authorId}/c/${record?.contentId}`}
                    >
                        {record?.chapter?.title}
                    </Link>
                    」 でコンテンツを購入しました
                </>
            );
        case CUBE_TRANSACTION_TYPE.creatorPayment:
        case CUBE_TRANSACTION_TYPE.userPayment:
            return (
                <>
                    「
                    <Link target="_blank" className="text-blue-700" href={getURL(record)}>
                        {record?.chapter?.title}
                    </Link>
                    」でAI料金として支払いしました
                </>
            );
        case CUBE_TRANSACTION_TYPE.giveCube:
        case CUBE_TRANSACTION_TYPE.receiveCube:
            return '手動で追加しました';
        case CUBE_TRANSACTION_TYPE.createPayment:
        case CUBE_TRANSACTION_TYPE.stripeCharge:
            return (
                <>
                    {record?.memo && (
                        <div>
                            <span className="text-blue-700">{record?.memo}</span>
                            を購入しました
                        </div>
                    )}
                </>
            );
        case CUBE_TRANSACTION_TYPE.donor:
            return (
                <>
                    「
                    <Link
                        target="_blank"
                        className="text-blue-700"
                        href={`${process.env.NEXT_PUBLIC_ROIDEMIA_URL}/u/${record?.studio?.studioId ? record?.studio?.studioId : record?.authorId}/c/${record?.contentId}/s/${record?.chapterId}`}
                    >
                        {record?.chapter?.title}
                    </Link>
                    」 チャプターに寄付しました
                </>
            );
        case CUBE_TRANSACTION_TYPE.recipient:
            return (
                <>
                    「
                    <Link
                        target="_blank"
                        className="text-blue-700"
                        href={`${process.env.NEXT_PUBLIC_ROIDEMIA_URL}/u/${record?.studio?.studioId ? record?.studio?.studioId : record?.authorId}/c/${record?.contentId}/s/${record?.chapterId}`}
                    >
                        {record?.chapter?.title}
                    </Link>
                    」ャプターからの寄付を受け取る
                </>
            );
        default:
            return '';
    }
};

const PROVIDER_TYPE = {
    andom: 'andom',
    kuden: 'kuden',
};

const getURL = (record: CubeHistory) => {
    if (record.provider == PROVIDER_TYPE.kuden) {
        return `/e/kuden/embed?content_id=${record?.contentId}&chapter_id=${record?.chapterId}&username=${record?.studio.authorName}&uid=${record?.studio.id}`;
    } else {
        return `/u/${record?.studio?.studioId ? record?.studio?.studioId : record?.authorId}/c/${record?.contentId}/s/${record?.chapterId}`;
    }
};
