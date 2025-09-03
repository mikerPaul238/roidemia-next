import React, { FC } from 'react';
import dynamic from 'next/dynamic';

const KudenEmbed = dynamic(() => import('@/components/Sample/KudenEmbed'), {
    ssr: false,
});

interface EmbedPageProps {
    params: {
        enterprise_alias: string;
    };
    searchParams: {
        content_id?: string;
        chapter_id?: string;
    };
}

const SampleKudenPage: FC<EmbedPageProps> = async ({ searchParams }) => {
    const { chapter_id = '', content_id = '' } = searchParams;
    return <KudenEmbed contentId={content_id} chapterId={chapter_id} />;
};

export default SampleKudenPage;
