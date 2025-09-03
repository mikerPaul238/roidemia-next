import { Block } from './block';

export interface OldMessagesParams {
    userId: string;
    contentId: string;
    userName: string;
    allBlocks: Block[];
    currentBlockIndex: number;
}
