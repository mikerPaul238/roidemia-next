import { VideoBlockType } from '@/types/block';
import React from 'react';
import YouTube from 'react-youtube';

type Props = {
    video: VideoBlockType;
    nextBlock: () => void;
};

const YoutubeBlock = (props: Props) => {
    const { video, nextBlock } = props;
    const opts = {
        height: '500',
        width: '100%',
        playerVars: {
            autoplay: video.autoPlay ? 1 : 0,
            start: video.startAt,
            end: video.endAt,
        },
    };

    const handleReady = (event: any) => {
        const player = event.target;

        const play = setInterval(() => {
            const currentTime = player.getCurrentTime();
            if (currentTime >= video.endAt - 1) {
                nextBlock();
                clearInterval(play);
            }
        }, 1000);
    };

    function getYouTubeVideoId(url: string) {
        const regex =
            /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/;
        const match = url.match(regex);
        return match ? match[1] : null;
    }

    return <YouTube videoId={getYouTubeVideoId(video.url) ?? ''} opts={opts} onReady={handleReady} />;
};

export default YoutubeBlock;
