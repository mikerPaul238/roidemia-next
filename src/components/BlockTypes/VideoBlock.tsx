import { VideoBlockType } from '@/types/block';
import React, { useEffect, useState, useRef } from 'react';

type Props = {
    video: VideoBlockType;
    nextBlock: () => void;
};

const VideoBlock = (props: Props) => {
    const { video, nextBlock } = props;
    const [isNextBlock, setIsNextBlock] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);
    const handleVideo = () => {
        if (isNextBlock)
            if (videoRef.current && videoRef.current.currentTime >= video.endAt) {
                videoRef.current.pause();
                nextBlock();
                setIsNextBlock(false);
            }
    };

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.currentTime = video.startAt;
            if (video.autoPlay) {
                videoRef.current.play().catch((error) => {
                    console.error('Error attempting to play', error);
                });
            }
        }
    }, []);
    return (
        <div>
            <video ref={videoRef} onTimeUpdate={() => handleVideo()} controls>
                <source src={video.url} type="video/mp4" />
            </video>
        </div>
    );
};

export default VideoBlock;
