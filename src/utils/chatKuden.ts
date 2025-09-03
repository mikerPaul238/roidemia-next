import {
    INPUT,
    MULTI_TURN_PROMPT,
    NO_VARIABLE_TEXT,
    SINGLE_TURN_AI_PROMPT,
    SINGLE_TURN_PROMPT,
    TEXT_V2,
} from '@/constants/blockTypes';
import { CHAT_RULES } from '@/constants/chat';
import { CharacterBlock } from '@/types/character';
import { OldMessagesParams } from '@/types/chat';
import { MessageKuden } from '@/types/message';
import { getAnswerBlock } from './chat';
import ChapterService from '@/services/ChapterService';

interface IUserMessage {
    message: string;
    createdAt?: string;
}

interface IBotMessage {
    message: string;
    character: CharacterBlock;
    createdAt?: string;
}

export const convertUserMessage = ({ message, createdAt = '' }: IUserMessage) => {
    return {
        content: message,
        isPending: false,
        isUser: true,
        createdAt: createdAt ? createdAt : new Date().toISOString(),
    };
};

export const convertBotMessage = ({ message, character, createdAt = '' }: IBotMessage) => ({
    content: message,
    isPending: false,
    isUser: false,
    createdAt: createdAt ? createdAt : new Date().toISOString(),
    character,
});

export const getOldMessages = async ({
    allBlocks,
    userId,
    contentId,
    userName,
    currentBlockIndex,
}: OldMessagesParams): Promise<MessageKuden[]> => {
    const result: MessageKuden[] = [];

    const storages = await ChapterService.getStorageUserDataV2(userId);

    for (let i = 0; i <= currentBlockIndex; i++) {
        const block = allBlocks[i];
        let message = '';
        switch (block.type) {
            case NO_VARIABLE_TEXT:
            case TEXT_V2: {
                message = block.data?.message?.japanese?.replaceAll('{name}', userName);
                if (!message) break;

                if (block.data?.groupsStruct.length > 0) {
                    block.data?.groupsStruct?.forEach((struct: any) => {
                        const storage = storages?.find((storage: any) => storage.fieldPath === struct.userInput);
                        message = message.replace(struct.userInput, storage?.value ?? '');
                    });
                }

                if (!message) break;

                const character = block.characters.find((character) => character.isVoice) as CharacterBlock;
                const assistantMessage = convertBotMessage({ message, character });
                result.push(assistantMessage);

                break;
            }
            case INPUT:
                const storage = storages?.find((storage: any) => storage.storageId === block?.data?.id);
                message = storage?.value ?? '';
                if (message) {
                    const userMessage = convertUserMessage({ message });
                    result.push(userMessage);
                }
                break;

            case MULTI_TURN_PROMPT:
            case SINGLE_TURN_PROMPT:
            case SINGLE_TURN_AI_PROMPT: {
                const blockMessages = await ChapterService.getBlockMessages(userId, contentId, block.id);

                if (blockMessages) {
                    for (const message of blockMessages) {
                        if (!message.content) break;
                        switch (message.role) {
                            case CHAT_RULES.USER: {
                                const userMessage = convertUserMessage({
                                    message: message.content,
                                    createdAt: message.createdAt,
                                });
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
                                    createdAt: message.createdAt,
                                });
                                result.push(assistantMessage);
                                break;
                            }
                        }
                    }
                }
                break;
            }

            default:
        }
    }
    return result;
};
