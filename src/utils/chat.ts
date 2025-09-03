import {
    CHAR_MODE,
    CHAT_MODE,
    CHOICE,
    ENECOLOR_GRAPH_4,
    ENECOLOR_GRAPH,
    ENECOLOR_RANK_IMG,
    ENECOLOR_RANK_TEXT,
    ENECOLOR_RANK_TEXT_V2,
    ENECOLOR_RANK_IMG_V2,
    IMAGE,
    INPUT,
    MULTI_TURN_PROMPT,
    NO_VARIABLE_TEXT,
    SINGLE_TURN_AI_PROMPT,
    SINGLE_TURN_PROMPT,
    SLIDE,
    TEXT,
    TEXT_V2,
    VIDEO,
    VIMEO,
    YOUTUBE,
} from '@/constants/blockTypes';
import { CHAT_RULES } from '@/constants/chat';
import ChapterService from '@/services/ChapterService';
import EnecolorService from '@/services/EnecolorService';
import { Block, ResultData, VideoBlockType } from '@/types/block';
import { CharacterBlock } from '@/types/character';
import { OldMessagesParams } from '@/types/chat';
import { MessageType, Message } from '@/types/message';
import { convertEneColor4Result, convertEneColorResult } from './eneColor';

interface IUserMessage {
    message: string;
    createdAt?: string;
    isOpenAi?: boolean;
}

interface IBotMessage {
    message: string;
    character: CharacterBlock;
    isOpenAi?: boolean;
    createdAt?: string;
}

export const convertUserMessage = ({ message, createdAt = '', isOpenAi = false }: IUserMessage): Message => {
    return {
        type: MessageType.RIGHT,
        createdAt: createdAt ? createdAt : new Date().toISOString(),
        content: message,
        isOpenAi,
    };
};

export const convertBotMessage = ({ message, character, isOpenAi = false, createdAt = '' }: IBotMessage): Message => {
    return {
        type: MessageType.LEFT,
        createdAt: createdAt ? createdAt : new Date().toISOString(),
        content: message,
        character,
        isOpenAi,
    };
};

export function isFirebaseImageUrl(url: string) {
    const firebaseUrlPattern = /^https:\/\/firebasestorage\.googleapis\.com\/v0\/b\//;
    const urlWithoutQuery = url.split('?')[0];
    const imageExtensionsPattern = /\.(jpg|jpeg|png|gif|bmp|webp)$/i;
    return firebaseUrlPattern.test(url) && imageExtensionsPattern.test(urlWithoutQuery);
}

export const getOldMessages = async ({
    allBlocks,
    userId,
    contentId,
    userName,
    currentBlockIndex,
}: OldMessagesParams): Promise<Message[]> => {
    const result: Message[] = [];
    let activeMode: string = CHAT_MODE;

    const storages = await ChapterService.getStorageUserDataV2(userId);

    for (let i = 0; i <= currentBlockIndex; i++) {
        const block = allBlocks[i];
        let message = '';
        switch (block.type) {
            case TEXT:
            case NO_VARIABLE_TEXT:
            case TEXT_V2:
                message = block.data?.message?.japanese?.replaceAll('{name}', userName);
                if (!message) break;

                if (block.data?.groupsStruct.length > 0) {
                    block.data?.groupsStruct?.forEach((struct: any) => {
                        const storage = storages?.find((storage: any) => storage.fieldPath === struct.userInput);
                        message = message.replace(struct.userInput, storage?.value ?? '');
                    });
                }

                if (!message) break;

                if (isFirebaseImageUrl(message)) {
                    const messageNew: any = {
                        type: MessageType.IMAGE,
                        createdAt: new Date().toISOString(),
                        content: message as string,
                        block: {
                            ...block,
                            data: {
                                ...block.data,
                                url: message,
                                delay: 3,
                            },
                        },
                    };
                    result.push(messageNew);
                } else {
                    const character = block.characters.find((character) => character.isVoice) as CharacterBlock;
                    const assistantMessage = convertBotMessage({ message, character, isOpenAi: true });
                    // @ts-ignore
                    assistantMessage.activeMode = activeMode;
                    result.push(assistantMessage);
                }

                break;
            case ENECOLOR_RANK_TEXT:
            case ENECOLOR_RANK_TEXT_V2:
                message = block.data?.message?.japanese?.replaceAll('{name}', userName);
                if (!message) break;

                if (block.data?.groupsStruct.length > 0) {
                    block.data?.groupsStruct?.forEach((struct: any) => {
                        const storage = storages?.find((storage: any) => storage.fieldPath === struct.userInput);
                        message = message.replace(struct.userInput, storage?.value ?? '');
                    });
                }

                if (!message) break;
                if (block.isHidden) break;
                const character = block.characters.find((character) => character.isVoice) as CharacterBlock;
                const assistantMessage = convertBotMessage({ message, character, isOpenAi: true });
                // @ts-ignore
                assistantMessage.activeMode = activeMode;
                result.push(assistantMessage);

                break;
            case INPUT:
                const storage = storages?.find((storage: any) => storage.storageId === block?.data?.id);
                message = storage?.value ?? '';
                if (message) {
                    const userMessage = convertUserMessage({ message, isOpenAi: false });
                    // @ts-ignore
                    userMessage.activeMode = activeMode;
                    result.push(userMessage);
                }
                break;
            case IMAGE:
                result.push({
                    type: MessageType.IMAGE,
                    createdAt: new Date().toISOString(),
                    content: block.data?.url as string,
                    block,
                });
                break;
            case CHAT_MODE:
                activeMode = CHAT_MODE;
                break;
            case CHAR_MODE:
                activeMode = CHAR_MODE;
                break;
            case MULTI_TURN_PROMPT:
            case SINGLE_TURN_PROMPT:
            case SINGLE_TURN_AI_PROMPT:
                {
                    const blockMessages = await ChapterService.getBlockMessages(userId, contentId, block.id);
                    if (blockMessages) {
                        for (const message of blockMessages) {
                            if (!message.content) break;
                            switch (message.role) {
                                case CHAT_RULES.USER: {
                                    const userMessage = convertUserMessage({
                                        message: message.content,
                                        createdAt: message.createdAt,
                                        isOpenAi: true,
                                    });
                                    // @ts-ignore
                                    userMessage.activeMode = activeMode;
                                    result.push(userMessage);
                                    break;
                                }
                                case CHAT_RULES.ASSISTANT: {
                                    const blockAnswer = getAnswerBlock(allBlocks, block);
                                    const character = blockAnswer?.characters.find(
                                        (character) => character?.isAction
                                    ) as CharacterBlock;
                                    const assistantMessage = convertBotMessage({
                                        message: message.content,
                                        character,
                                        isOpenAi: true,
                                        createdAt: message.createdAt,
                                    });
                                    // @ts-ignore
                                    assistantMessage.activeMode = activeMode;
                                    result.push(assistantMessage);
                                    break;
                                }
                            }
                        }
                    }
                }
                break;
            case SLIDE:
                const listStorage = storages.filter((storage: any) => /\{\{[^\}]+:[^\}]+\}\}/.test(storage.fieldPath));
                result.push({
                    type: MessageType.SLIDE,
                    createdAt: new Date().toISOString(),
                    block,
                    storages: listStorage,
                });
                break;
            case VIDEO:
            case VIMEO:
            case YOUTUBE:
                result.push({
                    type: block.type as MessageType,
                    createdAt: new Date().toISOString(),
                    content: {
                        ...block.data,
                        autoPlay: false,
                    } as VideoBlockType,
                    block,
                });
                break;
            case CHOICE:
                const values = block?.data?.resultData?.map((item1: ResultData) => {
                    const match = storages.find((item2: ResultData) => item2.fieldPath === `{{${item1.fieldPath}}}`);
                    return match ? match.value : null; 
                }).filter((value: any) => value !== null);
                message = values.join(", ");
                if (message) {
                    const userMessage = convertUserMessage({ message, isOpenAi: false });
                    // @ts-ignore
                    userMessage.activeMode = activeMode;
                    result.push(userMessage);
                }
                break;
            case ENECOLOR_GRAPH_4: {
                const response = await EnecolorService.last(userId);
                const graphData = convertEneColor4Result(response?.score4);
                const eneColorResult: Message = {
                    type: MessageType.GRAPH_4,
                    graphData,
                    createdAt: new Date().toISOString(),
                };

                result.push(eneColorResult);

                break;
            }
            case ENECOLOR_GRAPH: {
                const response = await EnecolorService.last(userId);
                const graphData = convertEneColorResult(response?.score16);
                const eneColorResult: Message = {
                    type: MessageType.GRAPH,
                    graphData,
                    createdAt: new Date().toISOString(),
                };

                result.push(eneColorResult);

                break;
            }
            case ENECOLOR_RANK_IMG: {
                const image = block?.data?.groupsImg.find((item: any) => item?.name == block?.data?.color);
                const messageNew: any = {
                    type: MessageType.IMAGE,
                    createdAt: new Date().toISOString(),
                    content: image?.url as string,
                    block: {
                        ...block,
                        data: {
                            ...block.data,
                            url: image?.url,
                            delay: 3,
                        },
                    },
                };
                result.push(messageNew);
                break;
            }
            case ENECOLOR_RANK_IMG_V2: {
                const image = block?.data?.enecolorUrl;
                const messageNew: any = {
                    type: MessageType.IMAGE,
                    createdAt: new Date().toISOString(),
                    content: image as string,
                    block: {
                        ...block,
                        data: {
                            ...block.data,
                            url: image,
                            delay: 3,
                        },
                    },
                };
                if (!block.isHidden) result.push(messageNew);
                break;
            }
            default:
        }
    }
    return result;
};

// common

export const getPromptBlock = (blockList: Block[], answerBlock: Block) => {
    const promptBlock = blockList.find((block) => block.id === answerBlock.data?.promptBlockId);
    return promptBlock;
};

export const getAnswerBlock = (blockList: Block[], promptBlock: Block) => {
    const answerBlock = blockList.find((block) => block?.data?.promptBlockId === promptBlock?.id);
    return answerBlock;
};
