'use client';
import { Loading, SoundSwitch } from '@/components/UI';
import {
    CONTROL,
    INPUT,
    KUDEN_BLOCKS,
    LLM_VERSION_SETTING,
    MULTI_TURN_PROMPT,
    MULTI_TURN_PROMPT_ANSWER,
    NO_VARIABLE_TEXT,
    PRE_LOADING,
    SINGLE_TURN_AI_PROMPT,
    SINGLE_TURN_AI_PROMPT_ANSWER,
    SINGLE_TURN_PROMPT,
    SINGLE_TURN_PROMPT_ANSWER,
    SYSTEM_PROMPT,
    TEXT_V2,
} from '@/constants/blockTypes';
import { CHAPTER_HISTORY_STATUS } from '@/constants/chapter';
import { DIALOGUE_END_SETTING, INPUT_PLACEHOLDER_DEFAULT } from '@/constants/chat';
import { ENTERPRISE_AUDIO_SETTINGS } from '@/constants/localStorageKeys';
import { DEFAULT_MODEL_ID } from '@/constants/temp';
import ChapterService from '@/services/ChapterService';
import OpenAI from '@/services/OpenAI';
import { Block } from '@/types/block';
import { Chapter } from '@/types/chapter';
import { CharacterBlock } from '@/types/character';
import { MessageKuden } from '@/types/message';
import { getCharacterVoice } from '@/utils';
import { convertBotMessage, convertUserMessage, getOldMessages } from '@/utils/chatKuden';
import cn from '@/utils/cn';
import { stringTimeToSeconds } from '@/utils/common';
import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { FaRegLightbulb } from 'react-icons/fa';
import { animateScroll as scroll } from 'react-scroll';
import { useLocalStorage } from 'usehooks-ts';
import ChatInput from './Partials/ChatInput';
import LeftMessage from './Partials/LeftMessage';
import RightMessage from './Partials/RightMessage';
import SoundPermission from './Partials/SoundPermission';
import { isEmpty } from 'lodash';
interface AudioControl {
    isPlaying: boolean;
    source: string;
}
interface AudioSettings {
    volume: number;
    muted: boolean;
}
interface KudenEmbedProps {
    chapterId: string;
    userId: string;
    contentId: string;
    userName: string;
    chapters: Chapter[];
    chapterBlocks: CharacterBlock;
    disableEndButton: boolean;
}

const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
    volume: 100,
    muted: false,
};

const KudenEmbed: FC<KudenEmbedProps> = ({
    chapterId,
    userId,
    contentId,
    userName,
    chapters,
    chapterBlocks,
    disableEndButton,
}) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isChatted, setIsChatted] = useState(false);
    const [blockList, setBlockList] = useState<Block[]>([]);
    const [modelId, setModelId] = useState<string>('');

    const [conversations, setConversations] = useState<MessageKuden[]>([]);
    const [isDisableInput, setIsDisableInput] = useState(true);
    const [isPending, setIsPending] = useState(false);
    const [inputValue, setInputValue] = useState<string>('');
    const [activeBlock, setActiveBlock] = useState<Block | null>(null);

    const [isOpenPermissionModal, setIsOpenPermissionModal] = useState(true);
    const [inputPlaceholder, setInputPlaceholder] = useState<string>(INPUT_PLACEHOLDER_DEFAULT);
    const [maxText, setMaxText] = useState<number>(0);
    const [errMsg, setErrMsg] = useState<string>('');
    const [chatAIAnswer, setChatAIAnswer] = useState<string>('');
    const [answerCount, setAnswerCount] = useState<number>(1);

    const [isFirstChat, setIsFirstChat] = useState(true);

    const [audioControl, setAudioControl] = useState<AudioControl>({
        isPlaying: false,
        source: '',
    });
    const [audioSettings, setAudioSettings] = useLocalStorage<AudioSettings>(
        ENTERPRISE_AUDIO_SETTINGS,
        DEFAULT_AUDIO_SETTINGS
    );

    const audioRef = useRef<HTMLAudioElement>(null);

    if (audioRef.current) {
        audioRef.current.volume = audioSettings.volume / 100;
    }

    const isFirstRender = useRef(true);

    const resetPlaceholder = () => {
        setInputPlaceholder(INPUT_PLACEHOLDER_DEFAULT);
    };

    const requestToOpenAI = async (blockId: string, question: string = '') => {
        const result = await OpenAI.askAI({
            blockId,
            chapterId,
            contentId: contentId,
            nameVariable: userName,
            question: question,
            userId: userId,
            isFirstChat,
            isEmbed: true,
            isEnterprise: true,
            modelId: modelId,
            isPreview: false,
        });
        return result?.answerChatGPT || '';
    };

    const handleVoice = (character: CharacterBlock, message: string = '') => {
        if (!message.length) {
            setIsDisableInput(false);
            return;
        }

        const conversation = convertBotMessage({ message, character });

        setConversations((prev) => [...prev, conversation]);

        if (audioSettings.muted || !character?.isVoice) {
            handleAudioEnded();
        } else {
            setAudioUrl(
                getCharacterVoice({
                    text: message,
                    character: character,
                })
            );
        }
    };

    const handleBlock = async (block: Block) => {
        let message = '';
        const character = block.characters.find((character) => character.isAction) as CharacterBlock;
        switch (block.type) {
            case CONTROL:
            case PRE_LOADING:
            case LLM_VERSION_SETTING:
                nextBlock();
                break;
            case NO_VARIABLE_TEXT:
            case TEXT_V2:
                message = block.data?.message?.japanese?.replaceAll('{name}', userName);

                if (!message) {
                    nextBlock();
                    break;
                }
                if (block.data?.groupsStruct.length > 0) {
                    await ChapterService.getStorageUserDataV2(userId).then((storages) => {
                        block.data?.groupsStruct.forEach((struct: any) => {
                            const storage = storages!.find((storage: any) => storage.fieldPath === struct.userInput);
                            message = message.replace(struct.userInput, storage?.value ?? '');
                        });
                    });
                }
                handleVoice(character, message);

                break;

            case SYSTEM_PROMPT:
                await requestToOpenAI(block?.id);
                if (isFirstChat) {
                    setIsFirstChat(false);
                }
                nextBlock();
                break;

            case SINGLE_TURN_AI_PROMPT:
                message = await requestToOpenAI(block?.id);
                setChatAIAnswer(message);
                if (isFirstChat) {
                    setIsFirstChat(false);
                }
                nextBlock();
                break;

            case MULTI_TURN_PROMPT:
            case SINGLE_TURN_PROMPT:
                setMaxText(block?.data?.maxText || 0);
                if (block?.data?.userInput) {
                    setInputPlaceholder(block?.data?.userInput);
                }
                setIsDisableInput(false);
                break;

            case SINGLE_TURN_PROMPT_ANSWER:
            case SINGLE_TURN_AI_PROMPT_ANSWER:
                handleVoice(character, chatAIAnswer);
                setChatAIAnswer('');
                break;
            case MULTI_TURN_PROMPT_ANSWER:
                setIsDisableInput(true);
                handleVoice(character, chatAIAnswer);
                setChatAIAnswer('');
                switch (block?.data?.continueType) {
                    case DIALOGUE_END_SETTING.EXIT_BUTTON:
                        break;
                    case DIALOGUE_END_SETTING.END_INPUT:
                        if (block?.data?.dataEndInput.dataInput && block?.data?.specialCharacterToEnd) {
                            await ChapterService.storageUserDataV2(
                                userId,
                                block?.data?.dataEndInput.dataInput,
                                block?.data?.specialCharacterToEnd,
                                `{{${block?.data?.dataEndInput.fieldPath}}}`
                            );
                        }
                        break;
                    case DIALOGUE_END_SETTING.NUMBER_OF_ENDS:
                        break;
                    case DIALOGUE_END_SETTING.ENDING_TIME:
                        const timeout = stringTimeToSeconds(block?.data?.timeoutAnswer);
                        setTimeout(() => {
                            nextBlock();
                        }, timeout * 1000);
                        break;
                }
                break;
            case INPUT:
                setIsDisableInput(false);
                break;
            default:
                nextBlock();
        }
    };

    const nextBlock = () => {
        const newBlock = blockList.find(
            (block) => Number(block?.index) >= 0 && Number(block?.index) > (activeBlock?.index ?? 0)
        );
        setActiveBlock(newBlock as Block);

        if (newBlock) {
            ChapterService.readProcess(userId, chapterId, newBlock?.index as number);
        } else {
            ChapterService.finished(userId, chapterId);
        }
    };

    const initData = async () => {
        const isChatted = !isEmpty(chapters)
            ? chapters.find((chapter) => chapter?.id === chapterId)?.readStatus !== CHAPTER_HISTORY_STATUS.UNREAD
            : false;
        const _modelId = chapterBlocks?.modelIds ? chapterBlocks?.modelIds[0] : DEFAULT_MODEL_ID;
        setIsChatted(isChatted);
        setBlockList(chapterBlocks?.blocks as Block[]);
        setModelId(_modelId);

        return {
            blocks: chapterBlocks.blocks as Block[],
            currentBlockIndex: chapterBlocks?.currentContentIndex ?? -1,
        };
    };

    useEffect(() => {
        if (isLoading) {
            initData().then(() => {
                setIsLoading(false);
            });
        }
    }, []);

    useEffect(() => {
        if (activeBlock) {
            handleBlock(activeBlock);
        }
    }, [activeBlock]);

    const handleAudioEnded = () => {
        setAudioUrl('');
        switch (activeBlock?.type) {
            case NO_VARIABLE_TEXT:
            case SINGLE_TURN_PROMPT_ANSWER:
            case SINGLE_TURN_AI_PROMPT_ANSWER:
                nextBlock();
                break;

            case MULTI_TURN_PROMPT_ANSWER:
                const continueType = disableEndButton ? DIALOGUE_END_SETTING.INFINITE : activeBlock?.data?.continueType;
                switch (continueType) {
                    case DIALOGUE_END_SETTING.EXIT_BUTTON:
                    case DIALOGUE_END_SETTING.END_INPUT:
                    case DIALOGUE_END_SETTING.ENDING_TIME:
                        setIsDisableInput(false);
                        break;
                    case DIALOGUE_END_SETTING.NUMBER_OF_ENDS:
                        if (answerCount >= activeBlock?.data?.quantityAnswer) {
                            setAnswerCount(1);
                            nextBlock();
                        } else {
                            setAnswerCount((prev) => prev + 1);
                            setIsDisableInput(false);
                        }
                        break;
                    case DIALOGUE_END_SETTING.INFINITE:
                        setIsDisableInput(false);
                        break;
                }
                break;
            default:
                nextBlock();
        }

        scroll.scrollToBottom();
    };

    const sendQuestion = async () => {
        /** during loading do not allow user submit */
        if (isPending || isDisableInput) return;

        let message = '';
        const character = activeBlock?.characters.find((character) => character.isAction) as CharacterBlock;
        try {
            if (!inputValue?.trim()) return;
            setInputValue('');
            const inputValueCopy = inputValue.trim();

            setIsPending(true);

            setIsDisableInput(true);

            if (isFirstChat) {
                setIsFirstChat(false);
            }

            if (!isChatted) {
                setIsChatted(true);
            }

            const userMessage = convertUserMessage({ message: inputValueCopy });

            scroll.scrollToBottom();
            switch (activeBlock?.type) {
                case SINGLE_TURN_PROMPT:
                case SINGLE_TURN_AI_PROMPT: {
                    setConversations((prev) => [...prev, userMessage]);

                    message = await requestToOpenAI(activeBlock?.id, inputValueCopy);
                    setChatAIAnswer(message);
                    nextBlock();
                    break;
                }
                case MULTI_TURN_PROMPT: {
                    setConversations((prev) => [...prev, userMessage]);

                    message = await requestToOpenAI(activeBlock?.id, inputValueCopy);
                    setChatAIAnswer(message);
                    nextBlock();
                    break;
                }
                case MULTI_TURN_PROMPT_ANSWER: {
                    const continueType = disableEndButton
                        ? DIALOGUE_END_SETTING.INFINITE
                        : activeBlock?.data?.continueType;
                    switch (continueType) {
                        case DIALOGUE_END_SETTING.EXIT_BUTTON:
                        case DIALOGUE_END_SETTING.NUMBER_OF_ENDS:
                        case DIALOGUE_END_SETTING.ENDING_TIME:
                        case DIALOGUE_END_SETTING.INFINITE: {
                            setConversations((prev) => [...prev, userMessage]);

                            const message = await requestToOpenAI(activeBlock?.data?.promptBlockId, inputValueCopy);
                            handleVoice(character, message);
                            break;
                        }
                        case DIALOGUE_END_SETTING.END_INPUT: {
                            if (inputValueCopy?.includes(activeBlock?.data?.specialCharacterToEnd)) {
                                nextBlock();
                            } else {
                                setConversations((prev) => [...prev, userMessage]);

                                if (
                                    activeBlock?.data?.dataEndInput.dataInput &&
                                    activeBlock?.data?.specialCharacterToEnd
                                ) {
                                    ChapterService.storageUserDataV2(
                                        userId,
                                        activeBlock?.data?.dataEndInput.dataInput,
                                        inputValueCopy,
                                        `{{${activeBlock?.data?.dataEndInput.fieldPath}}}`
                                    );
                                }

                                const message = await requestToOpenAI(activeBlock?.data?.promptBlockId, inputValueCopy);
                                handleVoice(character, message);
                            }
                            break;
                        }
                        default:
                            nextBlock();
                    }
                    break;
                }
                case INPUT: {
                    setConversations((prev) => [...prev, userMessage]);
                    if (activeBlock.data!.dataInput) {
                        await ChapterService.storageUserDataV2(
                            userId,
                            activeBlock.data!.dataInput,
                            inputValue,
                            `{{${activeBlock.data!.fieldPath}}}`
                        );
                    }
                    nextBlock();
                    break;
                }
                default:
            }
        } catch (e) {
        } finally {
            scroll.scrollToBottom();
            setMaxText(activeBlock?.type === MULTI_TURN_PROMPT ? maxText : 0);
            resetPlaceholder();
            setIsPending(false);
        }
    };

    // -------------------Audio-------------------

    useEffect(() => {
        if (isFirstRender.current && audioControl.source) {
            isFirstRender.current = false;
            return;
        }
        if (audioControl.source && audioRef.current) {
            audioRef.current.onloadeddata = () => {
                handlePlay();
            };
        }
    }, [audioControl.source]);

    const setAudioUrl = (url: string) => {
        setAudioControl((prev) => ({
            ...prev,
            source: url,
        }));
    };

    const handlePlay = () => {
        if (audioRef.current) {
            audioRef.current.muted = false;
            audioRef.current.play();
            setAudioControl((prev) => ({
                ...prev,
                isPlaying: true,
            }));
        }
    };

    const handlePause = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            setAudioControl((prev) => ({
                ...prev,
                isPlaying: false,
            }));
        }
    };

    const toggleMuted = () => {
        if (!audioSettings.muted) {
            handlePause();
            handleAudioEnded();
        }
        setAudioSettings((prev) => ({
            ...prev,
            muted: !prev.muted,
        }));
    };

    const handleSkip = () => {
        if (isPending) return;

        if (audioRef.current?.src && audioControl.source) {
            audioRef.current.src = '';
            handleAudioEnded?.();
        }
    };

    const handleNewChat = async () => {
        setIsFirstChat(true);
        const { blocks } = await initData();
        const newBlock = blocks.find((block: Block) => KUDEN_BLOCKS.includes(block.type as string));
        setActiveBlock(newBlock as Block);
        setAudioControl((prev) => ({
            ...prev,
            isPlaying: true,
        }));
        handlePlay();
    };

    const handleContinueChat = async () => {
        const { blocks, currentBlockIndex } = await initData();
        setIsFirstChat(false);
        const oldMessages = await getOldMessages({
            userId,
            contentId,
            userName,
            allBlocks: blocks,
            currentBlockIndex: currentBlockIndex !== -1 ? currentBlockIndex : blocks?.length - 1,
        });
        setConversations(oldMessages);

        if (currentBlockIndex === -1) {
            setActiveBlock(null);
            return;
        }

        if (blocks[currentBlockIndex]?.type !== MULTI_TURN_PROMPT_ANSWER) {
            const nextBlock = blocks.find(
                (block, index) => index > currentBlockIndex && KUDEN_BLOCKS.includes(block.type as string)
            ) as Block;
            setActiveBlock(nextBlock);
        } else {
            setActiveBlock(blocks[currentBlockIndex]);
        }
    };

    const isShowNextBlockBtn = useMemo(
        () =>
            activeBlock?.type === MULTI_TURN_PROMPT_ANSWER &&
            activeBlock?.data?.continueType === 1 &&
            !disableEndButton,
        [activeBlock]
    );

    return (
        <>
            <audio autoPlay src={audioControl.source} ref={audioRef} muted onEnded={handleAudioEnded} />

            <div className="flex w-full items-center gap-x-2 fixed pb-6 pt-2 z-10 bg-[#edf0f7]">
                <FaRegLightbulb className="text-[#323232] text-[20px]" />
                <span className="text-[#0C111D] text-2xl font-bold">AIコーチング</span>
                {!isOpenPermissionModal && (
                    <SoundSwitch className="bg-[#CC5218]" isOn={!audioSettings.muted} onToggle={toggleMuted} />
                )}
            </div>

            <SoundPermission
                isOpen={!!isOpenPermissionModal}
                onClick={(isNewChat) => {
                    setIsOpenPermissionModal?.(false);
                    if (isNewChat) {
                        handleNewChat();
                    } else {
                        handleContinueChat();
                    }
                }}
                isLoading={isLoading}
                isChatted={isChatted}
            />

            {!isOpenPermissionModal && (
                <>
                    <div
                        className={cn('flex flex-col min-h-[100dvh] gap-y-6', {
                            'bg-[#edf0f7] pt-20 pb-[80px]': true,
                        })}
                        onClick={handleSkip}
                    >
                        {/* ----------- Render conversations ----------- */}
                        {conversations.map((message, index) =>
                            message.isUser ? (
                                <RightMessage key={index} {...message} variant={'enterprise'} />
                            ) : (
                                <LeftMessage key={index} {...message} variant={'enterprise'} />
                            )
                        )}
                        {isPending && <Loading />}

                        {isShowNextBlockBtn && (
                            <button
                                onClick={() => {
                                    setIsDisableInput(true);
                                    nextBlock();
                                }}
                                className="text-sm font-bold px-6 py-4 rounded-md w-fit mx-auto"
                                style={{
                                    backgroundColor: activeBlock?.data?.customTheme?.bgColor || '#c64a4a',
                                    color: activeBlock?.data?.customTheme?.textColor || 'white',
                                }}
                            >
                                {activeBlock?.data?.endButtonLabel}
                            </button>
                        )}
                    </div>
                    <div className={cn('w-full fixed bottom-0')}>
                        <ChatInput
                            error={errMsg}
                            placeholder={inputPlaceholder}
                            onSubmit={sendQuestion}
                            value={inputValue}
                            onChange={(e) => {
                                const msg = e.target.value;
                                setInputValue(msg);
                                if (!maxText || msg.length <= maxText) {
                                    setErrMsg('');
                                } else {
                                    setErrMsg(`${maxText}文字以内で入力してください`);
                                }
                            }}
                            variant={'enterprise'}
                            disabled={isDisableInput}
                        />
                    </div>
                </>
            )}
        </>
    );
};

export default KudenEmbed;
