import { MessageType } from '@/types/message';
import CharacterMode from './CharacterMode';
import Left from './Left';
import Right from './Right';
import { FC, memo, useMemo } from 'react';
import { CHAR_MODE } from '@/constants/blockTypes';
import ImageBlock from '@/components/BlockTypes/ImageBlock';
import { CharacterBlock } from '@/types/character';
import SlideBlock from '@/components/BlockTypes/SlideBlock';
import { Block, ChoiceBlockType, TimerBlockType, VideoBlockType } from '@/types/block';
import VideoBlock from '@/components/BlockTypes/VideoBlock';
import YoutubeBlock from '@/components/BlockTypes/YoutubeBlock';
import VimeoBlock from '@/components/BlockTypes/VimeoBlock';
import Graph16Block from '@/components/BlockTypes/Graph16Block';
import Graph4Block from '@/components/BlockTypes/Graph4Block';

interface MessageBlockProps {
    leftChar?: CharacterBlock | null;
    centerChar?: CharacterBlock | null;
    rightChar?: CharacterBlock | null;
    content?: string | VideoBlockType | ChoiceBlockType | TimerBlockType;
    type: MessageType;
    isOpenAi?: boolean;
    character?: CharacterBlock;
    createdAt: string;
    block?: Block;
    activeMode?: string;
    activeBlock: any;
    nextBlock: any;
    graphData?: number[];
    storages?: any;
    username?: string;
}
const MessageBlock: FC<MessageBlockProps> = ({
    leftChar,
    centerChar,
    rightChar,
    type,
    content,
    isOpenAi,
    character,
    block,
    activeMode,
    activeBlock,
    nextBlock,
    graphData,
    storages,
    username,
}) => {
    const anchor = useMemo(() => {
        if (type === MessageType.RIGHT) return '';
        const charId = character?.id;
        if (!charId) return 'center';
        if (charId === leftChar?.id) return 'left';
        if (charId === centerChar?.id) return 'center';
        if (charId === rightChar?.id) return 'right';
        return '';
    }, [character?.id, leftChar, centerChar, rightChar]);

    if (type === MessageType.GRAPH_4 && graphData) {
        return <Graph4Block data={graphData as number[] & { length: 4 }} className="max-w-80 mx-auto" />;
    }

    if (type === MessageType.GRAPH && graphData) {
        return <Graph16Block data={graphData as number[] & { length: 16 }} className="max-w-80 mx-auto" />;
    }

    // render character mode
    if (activeMode == CHAR_MODE) {
        return (
            <CharacterMode
                content={content as string}
                // @ts-ignore
                anchor={anchor}
                isOpenAi={isOpenAi}
                isUser={type === MessageType.RIGHT}
            />
        );
    }

    // render chat mode
    switch (type) {
        case MessageType.LEFT:
            return <Left content={(content as string) ?? ''} character={character} />;
        case MessageType.RIGHT:
            return <Right content={(content as string) ?? ''} />;
        case MessageType.IMAGE:
            return <ImageBlock activeBlockId={activeBlock?.id as string} block={block as Block} onEnded={nextBlock} />;
        case MessageType.SLIDE:
            return (
                <SlideBlock
                    activeBlockId={activeBlock?.id as string}
                    block={block as Block}
                    onEnded={nextBlock}
                    storages={storages}
                    username={username}
                />
            );
        case MessageType.VIDEO:
            return <VideoBlock video={content as VideoBlockType} nextBlock={nextBlock} />;
        case MessageType.VIMEO:
            return <VimeoBlock video={content as VideoBlockType} nextBlock={nextBlock} />;
        case MessageType.YOUTUBE:
            return <YoutubeBlock video={content as VideoBlockType} nextBlock={nextBlock} />;
    }
};
export default memo(MessageBlock);
