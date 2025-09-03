import { useEffect, useRef, useState } from 'react';
import Player from '@vimeo/player';
import { VideoBlockType } from '@/types/block';

type Props = {
    video: VideoBlockType;
    nextBlock: () => void;
};

const VimeoBlock = (props: Props) => {
    const { video, nextBlock } = props;
    const vimeoRef = useRef<HTMLDivElement>(null);
    const playerRef = useRef<Player | null>(null);
    const [hasNextBlockRun, setHasNextBlockRun] = useState(false);

    const getVimeoId = (url: string) => {
        const regex = /vimeo\.com\/(\d+)/;
        const match = url.match(regex);
        return match ? Number(match[1]) : 0;
    };

    useEffect(() => {
        if (vimeoRef.current) {
            playerRef.current = new Player(vimeoRef.current, {
                id: getVimeoId(video.url),
                autoplay: video.autoPlay,
            });

            playerRef.current.setCurrentTime(video.startAt);

            const updateTime = () => {
                if (playerRef.current) {
                    playerRef.current
                        .getCurrentTime()
                        .then((time) => {
                            if (time >= video.endAt && !hasNextBlockRun) {
                                nextBlock();
                                setHasNextBlockRun(true);
                            }
                        })
                        .catch((error) => {
                            console.error('Error getting current time:', error);
                        });
                }
            };

            playerRef.current.on('timeupdate', updateTime);

            return () => {
                if (playerRef.current) {
                    playerRef.current.off('timeupdate', updateTime);
                }
            };
        }
    }, [video, nextBlock, hasNextBlockRun]);

    return <div className="vimeo-block" ref={vimeoRef} />;
};

export default VimeoBlock;
