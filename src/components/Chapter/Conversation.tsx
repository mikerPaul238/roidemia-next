'use client';
import {
    BACKGROUND,
    CHAR_MODE,
    CHAT_MODE,
    CHOICE,
    CONTROL,
    DELAY,
    ENECOLOR_BLOCKS,
    ENECOLOR_GRAPH,
    ENECOLOR_GRAPH_4,
    ENECOLOR_RANK_IMG,
    ENECOLOR_RANK_IMG_V2,
    ENECOLOR_RANK_TEXT,
    ENECOLOR_RANK_TEXT_V2,
    IMAGE,
    INPUT,
    LLM_VERSION_SETTING,
    MODE_TYPES,
    MULTI_TURN_PROMPT,
    MULTI_TURN_PROMPT_ANSWER,
    NO_VARIABLE_TEXT,
    POPUP,
    PRE_LOADING,
    SINGLE_TURN_AI_PROMPT,
    SINGLE_TURN_AI_PROMPT_ANSWER,
    SINGLE_TURN_PROMPT,
    SINGLE_TURN_PROMPT_ANSWER,
    SLIDE,
    SYSTEM_PROMPT,
    TEMPORARY_BLOCKS,
    TEXT,
    TEXT_V2,
    TIMER_START,
    TIMER_TRIGGER,
    VIDEO,
    VIMEO,
    YOUTUBE,
} from '@/constants/blockTypes';
import { CHAPTER_HISTORY_STATUS } from '@/constants/chapter';
import { DIALOGUE_END_SETTING, INPUT_PLACEHOLDER_DEFAULT } from '@/constants/chat';
import { DEFAULT_AUDIO_SETTINGS } from '@/constants/embed';
import { CHARACTER_AUDIO_SETTINGS } from '@/constants/localStorageKeys';
import { DEFAULT_MODEL_ID } from '@/constants/temp';
import { setCube } from '@/redux/features/cubeSlice';
import ChapterService, { ChapterParams } from '@/services/ChapterService';
import EnecolorService from '@/services/EnecolorService';
import OpenAI from '@/services/OpenAI';
import {
    BackgroundBlockType,
    Block,
    ChoiceBlockType,
    NumberBlockType,
    TimerBlockType,
    VideoBlockType,
} from '@/types/block';
import { Chapter, ChapterDetail } from '@/types/chapter';
import { CharacterBlock } from '@/types/character';
import { Content } from '@/types/content';
import { AudioControl } from '@/types/embed';
import { Message, MessageType } from '@/types/message';
import { getCharacterVoice } from '@/utils';
import { convertBotMessage, convertUserMessage, getOldMessages, isFirebaseImageUrl } from '@/utils/chat';
import cn from '@/utils/cn';
import { stringTimeToSeconds } from '@/utils/common';
import { convertEneColor4Result, convertEneColorResult } from '@/utils/eneColor';
import { cloneDeep, isEmpty } from 'lodash';
import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Element, scroller } from 'react-scroll';
import { useLocalStorage } from 'usehooks-ts';
import ChoiceBlock from '../BlockTypes/ChoiceBlock';
import DelayBlock from '../BlockTypes/DelayBlock';
import NumberBlock from '../BlockTypes/NumberBlock';
import PopupBlock from '../BlockTypes/PopupBlock';
import TimerBlock from '../BlockTypes/TimerBlock';
import TimerTriggerBlock from '../BlockTypes/TimerTriggerBlock';
import AudioSettingModal from '../Common/AudioSettingModal';
import EndedChapterModal from '../Common/EndedChapterModal';
import SoundPermission from '../Common/SoundPermission';
import { Loading } from '../UI';
import CharacterList from '../UI/CharacterList';
import HeaderChat from './Header/HeaderChat';
import Input from './Partials/Input';
import MessageBlock from './Partials/MessageBlock';
import EneColorNotification from '../Common/EneColorNotification';
import { useAppSelector } from '@/redux/store';
import { useRouter } from 'next/navigation';
import PurchaseRequiredModal from '../Common/PurchaseRequiredModal';
import { setCookie } from 'cookies-next';
import { STRIPE_CALLBACK_URL } from '@/constants';
import { useChapterList } from '@/hooks/data';

export interface ConversationProps {
    nickname: string;
    chapterId: string;
    userId: string;
    contentId: string;
    userName: string;
    chapterDetail: ChapterDetail;
    chapters: Chapter[];
    chapterBlocks: CharacterBlock;
    type: 'default' | 'embed' | 'webview';
    content?: Content;
    isAllChapterLoading?: boolean;
    isPreview?: boolean;
    token?: string;
}

const Conversation: FC<ConversationProps> = ({
    nickname,
    chapterId,
    userId,
    contentId,
    userName,
    chapterDetail,
    chapters,
    chapterBlocks,
    type = 'default',
    content,
    isAllChapterLoading,
    isPreview = false,
    token,
}) => {
    const dispatch = useDispatch();
    const router = useRouter();
    const user = useAppSelector((state) => state.authReducer.user);
    const cube = useAppSelector((state) => state.cubeReducer.cube);
    const { data: chapterList, mutate: refreshChapterList } = useChapterList(contentId as string, userId);
    // state common
    const [isLoading, setIsLoading] = useState(true);
    const [isChatted, setIsChatted] = useState(false);
    const [blockList, setBlockList] = useState<Block[]>([]);
    const [modelId, setModelId] = useState<string>('');
    const [isFirstChat, setIsFirstChat] = useState(true);
    const [isShowEneColorNotification, setIsShowEneColorNotification] = useState(false);
    const [isDictaphone, setIsDictaphone] = useState<boolean>(false);

    const [conversations, setConversations] = useState<Message[]>([]);
    const [isPending, setIsPending] = useState(false);
    const [activeBlock, setActiveBlock] = useState<Block | null>(null);

    // state form
    const [isDisableInput, setIsDisableInput] = useState(true);
    const [inputValue, setInputValue] = useState<string>('');
    const [inputPlaceholder, setInputPlaceholder] = useState<string>(INPUT_PLACEHOLDER_DEFAULT);
    const [maxText, setMaxText] = useState<number>(0);
    const [errMsg, setErrMsg] = useState<string>('');

    // state openai
    const [chatAIAnswer, setChatAIAnswer] = useState<string>('');

    // state dialogue setting
    const [answerCount, setAnswerCount] = useState<number>(0);

    // state modal
    const [isEndedChapterModalOpen, setIsOpenChapterModal] = useState(false);
    const [isOpenPermissionModal, setIsOpenPermissionModal] = useState(true);

    // state block type
    const [activeMode, setActiveMode] = useState<string>(content?.defaultMode || CHAT_MODE);
    const [delay, setDelay] = useState<number | null>(null);
    const [choice, setChoice] = useState<ChoiceBlockType | null>(null);
    const [timer, setTimer] = useState<TimerBlockType | null>(null);
    const [number, setNumber] = useState<NumberBlockType | null>(null);
    const [timeLeft, setTimeLeft] = useState(0);
    const [background, setBackground] = useState<BackgroundBlockType | null>(null);

    // character position
    const [leftChar, setLeftChar] = useState<CharacterBlock | null>(null);
    const [centerChar, setCenterChar] = useState<CharacterBlock | null>(null);
    const [rightChar, setRightChar] = useState<CharacterBlock | null>(null);

    // states character
    const [characters, setCharacters] = useState<CharacterBlock[]>([]);
    const [activeCharacter, setActiveCharacter] = useState<CharacterBlock | null>(null);

    // states enecolor
    const [eneColor, setEneColor] = useState<any>(null);

    // audio settings
    const [characterAudioSetting, setCharacterAudioSettings] = useLocalStorage(CHARACTER_AUDIO_SETTINGS, {});
    const [audioControl, setAudioControl] = useState<AudioControl>({
        isPlaying: false,
        source: '',
    });
    const [audioSettings, setAudioSettings] = useState(DEFAULT_AUDIO_SETTINGS);
    const audioRef = useRef<HTMLAudioElement>(null);
    const [purchaseRequired, setPurchaseRequired] = useState(false);

    if (audioRef.current) {
        audioRef.current.volume = audioSettings.volume / 100;
    }

    const isFirstRender = useRef(true);

    const chapterStatus = useMemo(() => {
        return chapters.find((chapter) => chapter.id === chapterId)?.status ?? 'free';
    }, [chapters, chapterId]);

    const chapterPrice = useMemo(() => {
        return chapters.find((chapter) => chapter.id === chapterId)?.energyCube ?? 0;
    }, [chapters, chapterId]);

    const checkCreator = useMemo(() => {
        return chapterDetail.creator.id === user?.uid;
    }, [chapterDetail, user]);

    const __username__ = useMemo(() => {
        return user?.displayName ?? userName;
    }, [user, userName]);

    const __uid__ = useMemo(() => {
        return user?.uid ?? userId;
    }, [user, userId]);

    const chapterNext = useMemo(() => {
        const currentIndex = chapters?.findIndex((chapter) => chapter.id === chapterId);
        if (currentIndex === -1 || currentIndex === (chapters?.length ?? 0) - 1) return;
        return chapters?.[currentIndex! + 1];
    }, [chapters, chapterId]);

    const AIModelId = useMemo(() => {
        if (isEmpty(chapterBlocks?.blocks)) return null;

        const versionSettingBlock = chapterBlocks?.blocks.find((block) => block.type === LLM_VERSION_SETTING);
        if (versionSettingBlock) {
            return versionSettingBlock.data?.modelId;
        }

        return null;
    }, [chapterBlocks?.blocks]);

    const resetPlaceholder = () => {
        setInputPlaceholder(INPUT_PLACEHOLDER_DEFAULT);
    };

    const requestToOpenAI = async (blockId: string, question: string = '') => {
        try {
            setIsPending(true);
            let params = {
                blockId,
                chapterId,
                contentId: contentId,
                nameVariable: __username__,
                question: question,
                userId: __uid__,
                isFirstChat,
                modelId: modelId,
                isEmbed: false,
                isEnterprise: false,
                isPreview,
            };

            if (['embed'].includes(type)) {
                params.isEmbed = true;
            }

            const result = await OpenAI.askAI(params);
            const { answerChatGPT = '', currentEnergyCube = 0 } = result;
            if (answerChatGPT === 'キューブが足りないのでご購入ください。' && !isEmbed) {
                setPurchaseRequired(true);
            }

            if (['default'].includes(type) && currentEnergyCube) {
                dispatch(setCube(currentEnergyCube));
            }

            return answerChatGPT;
        } finally {
            setIsPending(false);
        }
    };

    const handleVoice = (character: CharacterBlock, message: string = '', isOpenAi: boolean = false) => {
        if (!message.length) {
            setIsDisableInput(false);
            return;
        }

        const conversation = convertBotMessage({ message, character, isOpenAi });

        conversation.activeMode = activeMode;
        setConversations((prev) => [...prev, conversation]);

        if (audioSettings.muted || !character?.isVoice) {
            handleAudioEnded();
        } else {
            setActiveCharacter(character);
            const newChar: CharacterBlock = cloneDeep(character);

            try {
                // @ts-ignore
                if (characterAudioSetting?.[String(character.id)]) {
                    newChar.voice = {
                        ...newChar.voice,
                        // @ts-ignore
                        pitch: characterAudioSetting[String(character.id)].pitch,
                        // @ts-ignore
                        volume: characterAudioSetting[String(character.id)].volume,
                        // @ts-ignore
                        speed: characterAudioSetting[String(character.id)].speed,
                    };
                }
            } catch (e) {}

            setAudioUrl(
                getCharacterVoice({
                    text: message,
                    character: newChar,
                })
            );
        }
    };

    const handleBlock = async (block: Block) => {
        let message = '';
        const character = block.characters.find((character) => character.isAction) as CharacterBlock;
        setCharacters(block?.characters);
        switch (block.type) {
            case CONTROL:
                nextBlock();
                break;
            case VIDEO:
            case VIMEO:
            case YOUTUBE:
                setConversations((prev) => [
                    ...prev,
                    {
                        type: block.type as MessageType,
                        createdAt: new Date().toISOString(),
                        content: block.data as VideoBlockType,
                    },
                ]);
                break;
            case DELAY:
                setDelay(block?.data?.seconds);
                break;
            case CHOICE:
                const storages = await ChapterService.getStorageUserDataV2(__uid__);
                if (block?.data) {
                    block?.data.referenceData.forEach((ref: any) => {
                        const matchedItem = storages.find((item: any) => item.storageId === ref.dataInput);
                        if (matchedItem) {
                            ref.fixedValue = matchedItem.value;
                        }
                    });
                }
                setChoice(block?.data as ChoiceBlockType);
                break;
            case PRE_LOADING:
            case LLM_VERSION_SETTING:
                nextBlock();
                break;
            case TEXT:
            case NO_VARIABLE_TEXT:
            case TEXT_V2:
                message = block.data?.message?.japanese?.replaceAll('{name}', __username__);

                if (!message) {
                    nextBlock();
                    break;
                }
                if (block.data?.groupsStruct.length > 0) {
                    try {
                        await ChapterService.getStorageUserDataV2(__uid__).then((storages) => {
                            block.data?.groupsStruct.forEach((struct: any) => {
                                const storage = storages!.find(
                                    (storage: any) => storage.fieldPath === struct.userInput
                                );
                                message = message.replace(struct.userInput, storage?.value ?? '');
                            });
                        });
                    } catch (error) {
                        console.log(error);
                    }
                }
                if (!message) {
                    nextBlock();
                    break;
                }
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

                    setConversations((prev) => [...prev, messageNew]);
                    nextBlock();
                } else {
                    handleVoice(character, message);
                }
                break;

            case ENECOLOR_RANK_TEXT_V2:
                message = block.data?.message?.japanese?.replaceAll('{name}', __username__);

                if (!message) {
                    nextBlock();
                    break;
                }
                if (block.data?.groupsStruct.length > 0) {
                    await ChapterService.getStorageUserDataV2(__uid__).then((storages) => {
                        block.data?.groupsStruct.forEach((struct: any) => {
                            const storage = storages!.find((storage: any) => storage.fieldPath === struct.userInput);
                            message = message.replace(struct.userInput, storage?.value ?? '');
                        });
                    });
                }

                if (!message) {
                    nextBlock();
                    break;
                }

                if (block.data?.dataInput && block.data?.fieldPath) {
                    await ChapterService.storageUserDataV2(
                        __uid__,
                        block.data!.dataInput,
                        message,
                        `{{${block.data!.fieldPath}}}`
                    );
                }

                if (!block.isHidden) handleVoice(character, message);
                else nextBlock();
                break;
            case SYSTEM_PROMPT:
                let systemMessage = await requestToOpenAI(block?.id);
                if (block.data?.dataInput && block.data?.fieldPath) {
                    await ChapterService.storageUserDataV2(
                        userId,
                        block.data!.dataInput,
                        systemMessage,
                        `{{${block.data!.fieldPath}}}`
                    );
                }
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
                if (cube === 0 && !isEmbed && chapterDetail.chapter.aiFee === 'user') {
                    setPurchaseRequired(true);
                }

                setMaxText(block?.data?.maxText || 0);
                if (block?.data?.userInput) {
                    setInputPlaceholder(block?.data?.userInput);
                }
                setIsDisableInput(false);
                break;

            case SINGLE_TURN_PROMPT_ANSWER:
            case SINGLE_TURN_AI_PROMPT_ANSWER:
                if (block.data?.dataInput && block.data?.fieldPath) {
                    await ChapterService.storageUserDataV2(
                        userId,
                        block.data!.dataInput,
                        chatAIAnswer,
                        `{{${block.data!.fieldPath}}}`
                    );
                }
                handleVoice(character, chatAIAnswer, true);
                setChatAIAnswer('');
                break;
            case MULTI_TURN_PROMPT_ANSWER:
                setIsDisableInput(true);
                handleVoice(character, chatAIAnswer, true);
                if (block.data?.dataInput && block.data?.fieldPath) {
                    await ChapterService.storageUserDataV2(
                        userId,
                        block.data!.dataInput,
                        chatAIAnswer,
                        `{{${block.data!.fieldPath}}}`
                    );
                }
                setChatAIAnswer('');
                switch (block?.data?.continueType) {
                    case DIALOGUE_END_SETTING.EXIT_BUTTON:
                    case DIALOGUE_END_SETTING.NUMBER_OF_ENDS:
                    case DIALOGUE_END_SETTING.END_INPUT:
                        break;
                    case DIALOGUE_END_SETTING.ENDING_TIME:
                        const timeout = stringTimeToSeconds(block?.data?.timeoutAnswer);
                        setTimeout(() => {
                            nextBlock();
                        }, timeout * 1000);
                        break;
                }
                break;
            case CHAT_MODE:
                setActiveMode(CHAT_MODE);
                nextBlock();
                break;
            case CHAR_MODE:
                setActiveMode(CHAR_MODE);
                nextBlock();
                break;

            case IMAGE:
                setConversations((prev) => [
                    ...prev,
                    {
                        type: MessageType.IMAGE,
                        createdAt: new Date().toISOString(),
                        content: block.data?.url as string,
                        block,
                    },
                ]);
                break;
            case SLIDE:
                await ChapterService.getStorageUserDataV2(__uid__).then((storages) => {
                    const listStorage = storages.filter((storage: any) =>
                        /\{\{[^\}]+:[^\}]+\}\}/.test(storage.fieldPath)
                    );
                    setConversations((prev) => [
                        ...prev,
                        {
                            type: MessageType.SLIDE,
                            createdAt: new Date().toISOString(),
                            block,
                            storages: listStorage,
                        },
                    ]);
                });
                break;
            case INPUT:
                setIsDictaphone(false);
                if (Number.isFinite(Number(block?.data?.min)) && Number.isFinite(Number(block?.data?.max))) {
                    setIsDisableInput(true);
                    setNumber(block.data as NumberBlockType);
                } else setIsDisableInput(false);
                break;
            case POPUP:
                break;
            case TIMER_START:
                setTimer(block?.data as TimerBlockType);
                break;
            case TIMER_TRIGGER:
                const duration =
                    (Number(block.data!.groupsHourStructure?.userInput) || 0) * 3600 +
                    (Number(block.data!.groupsMinuteStructure?.userInput) || 0) * 60 +
                    (Number(block.data!.groupsSecondStructure?.userInput) || 0);
                setTimeLeft(duration);
                break;
            case BACKGROUND:
                setBackground(block?.data as BackgroundBlockType);
                nextBlock();
                break;
            case ENECOLOR_GRAPH_4: {
                const result = convertEneColor4Result(eneColor?.score4);
                const eneColorResult: Message = {
                    type: MessageType.GRAPH_4,
                    graphData: result,
                    createdAt: new Date().toISOString(),
                };

                setConversations((prev) => [...prev, eneColorResult]);
                nextBlock();
                break;
            }
            case ENECOLOR_GRAPH: {
                const result = convertEneColorResult(eneColor?.score16);
                const eneColorResult: Message = {
                    type: MessageType.GRAPH,
                    graphData: result,
                    createdAt: new Date().toISOString(),
                };

                setConversations((prev) => [...prev, eneColorResult]);
                nextBlock();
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
                setConversations((prev) => [...prev, messageNew]);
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
                if (block.data?.dataInput && block.data?.fieldPath) {
                    await ChapterService.storageUserDataV2(
                        __uid__,
                        block.data!.dataInput,
                        image,
                        `{{${block.data!.fieldPath}}}`
                    );
                }
                if (!block.isHidden) setConversations((prev) => [...prev, messageNew]);
                nextBlock();
                break;
            }
            default:
                nextBlock();
        }
    };

    const nextBlock = () => {
        const newBlock = blockList.find(
            (block) => Number(block?.index) >= 0 && Number(block?.index) > (activeBlock?.index ?? 0)
        );

        if (newBlock?.index == 1 && newBlock) {
            for (const item of newBlock.characters) {
                setCharacterAudioSettings((prev) => ({
                    ...prev,
                    [String(item.id)]: {
                        pitch: item.voice.pitch,
                        volume: item.voice.volume,
                        speed: item.voice.speed,
                    },
                }));
            }
        }

        setActiveBlock(newBlock as Block);
        if (newBlock) {
            if (![INPUT].includes(newBlock.type))
                ChapterService.readProcess(__uid__, chapterId, newBlock?.index as number);
        } else {
            ChapterService.finished(__uid__, chapterId);
            refreshChapterList();
            router.refresh();
            setIsOpenChapterModal(true);
        }
    };

    const initData = async () => {
        EnecolorService.last(__uid__).then((data) => {
            setEneColor(data);
        });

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

    const scrollToBottom = () => {
        scroller.scrollTo('bottom-chat', {
            duration: 800,
            delay: 0,
            containerId: 'chat-wrapper',
            smooth: 'easeInOutQuart',
        });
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
            if (
                ENECOLOR_BLOCKS.includes(activeBlock.type as string) &&
                isEmpty(eneColor?.score16) &&
                isEmpty(eneColor?.score4)
            ) {
                setIsShowEneColorNotification(true);
                return;
            }
            handleBlock(activeBlock);
        }
    }, [activeBlock]);

    const handleAudioEnded = () => {
        scrollToBottom();
        setAudioUrl('');
        switch (activeBlock?.type) {
            case TEXT:
            case NO_VARIABLE_TEXT:
            case TEXT_V2:
            case SINGLE_TURN_PROMPT_ANSWER:
            case SINGLE_TURN_AI_PROMPT_ANSWER:
            case ENECOLOR_RANK_TEXT:
            case ENECOLOR_RANK_TEXT_V2:
                nextBlock();
                break;

            case MULTI_TURN_PROMPT_ANSWER:
                switch (activeBlock?.data?.continueType) {
                    case DIALOGUE_END_SETTING.EXIT_BUTTON:
                    case DIALOGUE_END_SETTING.END_INPUT:
                    case DIALOGUE_END_SETTING.ENDING_TIME:
                        setIsDisableInput(false);
                        break;
                    case DIALOGUE_END_SETTING.NUMBER_OF_ENDS:
                        if (answerCount + 1 >= activeBlock?.data?.quantityAnswer) {
                            setAnswerCount(0);
                            nextBlock();
                            break;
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
                break;
        }
        setActiveCharacter(null);
    };

    const sendQuestion = async (value?: string) => {
        /** during loading do not allow user submit */
        if ((isPending || isDisableInput) && !value) return;

        let message = '';
        const character = activeBlock?.characters.find((character) => character.isAction) as CharacterBlock;
        try {
            if (!value) return;
            const inputValueCopy = value ? value.trim() : '';
            // setIsPending(true);
            setIsDisableInput(true);
            if (isFirstChat) {
                setIsFirstChat(false);
            }
            if (!isChatted) {
                setIsChatted(true);
            }

            const userMessage = convertUserMessage({ message: inputValueCopy });
            // @ts-ignore
            userMessage.activeMode = activeMode;
            switch (activeBlock?.type) {
                case SINGLE_TURN_PROMPT:
                case SINGLE_TURN_AI_PROMPT: {
                    userMessage.isOpenAi = true;
                    setConversations((prev) => [...prev, userMessage]);
                    if (activeBlock.data?.dataInput && activeBlock.data?.fieldPath) {
                        await ChapterService.storageUserDataV2(
                            userId,
                            activeBlock.data!.dataInput,
                            inputValueCopy,
                            `{{${activeBlock.data!.fieldPath}}}`
                        );
                    }
                    message = await requestToOpenAI(activeBlock?.id, inputValueCopy);
                    setChatAIAnswer(message);
                    nextBlock();
                    break;
                }
                case MULTI_TURN_PROMPT: {
                    userMessage.isOpenAi = true;
                    setConversations((prev) => [...prev, userMessage]);
                    if (activeBlock.data?.dataInput && activeBlock.data?.fieldPath) {
                        await ChapterService.storageUserDataV2(
                            userId,
                            activeBlock.data!.dataInput,
                            inputValueCopy,
                            `{{${activeBlock.data!.fieldPath}}}`
                        );
                    }
                    message = await requestToOpenAI(activeBlock?.id, inputValueCopy);
                    setChatAIAnswer(message);
                    nextBlock();
                    break;
                }
                case MULTI_TURN_PROMPT_ANSWER: {
                    userMessage.isOpenAi = true;
                    switch (activeBlock?.data?.continueType) {
                        case DIALOGUE_END_SETTING.EXIT_BUTTON:
                        case DIALOGUE_END_SETTING.NUMBER_OF_ENDS:
                        case DIALOGUE_END_SETTING.ENDING_TIME:
                        case DIALOGUE_END_SETTING.INFINITE: {
                            setConversations((prev) => [...prev, userMessage]);

                            const message = await requestToOpenAI(activeBlock?.data?.promptBlockId, inputValueCopy);

                            if (activeBlock.data?.dataInput) {
                                await ChapterService.storageUserDataV2(
                                    userId,
                                    activeBlock.data!.dataInput,
                                    message,
                                    `{{${activeBlock.data!.fieldPath}}}`
                                );
                            }

                            handleVoice(character, message, true);
                            break;
                        }
                        case DIALOGUE_END_SETTING.END_INPUT: {
                            if (inputValueCopy?.includes(activeBlock?.data?.specialCharacterToEnd)) {
                                nextBlock();
                            } else {
                                setConversations((prev) => [...prev, userMessage]);

                                if (
                                    activeBlock?.data?.dataEndInput.dataInput &&
                                    activeBlock?.data?.specialCharacterToEnd &&
                                    activeBlock?.data?.dataEndInput.fieldPath
                                ) {
                                    ChapterService.storageUserDataV2(
                                        __uid__,
                                        activeBlock?.data?.dataEndInput.dataInput,
                                        inputValueCopy,
                                        `{{${activeBlock?.data?.dataEndInput.fieldPath}}}`
                                    );
                                }

                                const message = await requestToOpenAI(activeBlock?.data?.promptBlockId, inputValueCopy);
                                handleVoice(character, message, true);
                            }
                            break;
                        }
                        default:
                    }
                    break;
                }
                case INPUT:
                    setNumber(null);
                    setConversations((prev) => [...prev, userMessage]);
                    if (activeBlock.data?.dataInput && activeBlock.data?.fieldPath) {
                        await ChapterService.storageUserDataV2(
                            __uid__,
                            activeBlock.data!.dataInput,
                            inputValueCopy,
                            `{{${activeBlock.data!.fieldPath}}}`
                        );
                    }
                    await ChapterService.readProcess(__uid__, chapterId, activeBlock?.index as number);
                    nextBlock();
                    break;
                case CHOICE:
                    setChoice(null);
                    const resultList = JSON.parse(inputValueCopy);
                    const newMessage = convertUserMessage({ message: resultList.join(', ') });
                    setConversations((prev) => [...prev, newMessage]);
                    const promises = activeBlock?.data?.resultData?.map((item: any, index: number) => {
                        if (item?.dataInput && item?.fieldPath) {
                            return ChapterService.storageUserDataV2(
                                __uid__,
                                item!.dataInput,
                                resultList[index],
                                `{{${item!.fieldPath}}}`
                            );
                        }
                        return null;
                    });

                    if (promises) {
                        await Promise.all(promises.filter(Boolean));
                    }

                    nextBlock();
                    break;
                default:
                    nextBlock();
            }
        } catch (e) {
        } finally {
            setInputValue('');
            setMaxText(activeBlock?.type === MULTI_TURN_PROMPT ? maxText : 0);
            resetPlaceholder();
            // setIsPending(false);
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
            audioRef.current!.muted = false;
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
        const newBlock = blocks.find((block: Block) => TEMPORARY_BLOCKS.includes(block.type as string));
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
            userId: __uid__,
            contentId,
            userName: __username__,
            allBlocks: blocks,
            currentBlockIndex: currentBlockIndex !== -1 ? currentBlockIndex : blocks?.length - 1,
        });

        setConversations(oldMessages);

        const oldMode = blocks.findLast((block) => MODE_TYPES.includes(block.type));

        const oldBackground = blocks.findLast((block, index) => block.type === BACKGROUND && index < currentBlockIndex);
        if (oldBackground) {
            setBackground(oldBackground.data as BackgroundBlockType);
        }

        if (oldMode) {
            setActiveMode(oldMode.type);
        }

        if (currentBlockIndex === -1) {
            setActiveBlock(null);
            return;
        }
        if (blocks[currentBlockIndex].type !== MULTI_TURN_PROMPT_ANSWER) {
            const nextBlock = blocks.find(
                (block, index) => index > currentBlockIndex && TEMPORARY_BLOCKS.includes(block.type as string)
            ) as Block;

            if (nextBlock) {
                for (const item of nextBlock.characters) {
                    setCharacterAudioSettings((prev) => ({
                        ...prev,
                        [String(item.id)]: {
                            pitch: item.voice.pitch,
                            volume: item.voice.volume,
                            speed: item.voice.speed,
                        },
                    }));
                }
            }
            setActiveBlock(nextBlock);
        } else {
            setActiveBlock(blocks[currentBlockIndex]);
        }
    };

    const isShowNextBlockBtn = useMemo(
        () =>
            activeBlock?.type === MULTI_TURN_PROMPT_ANSWER &&
            activeBlock?.data?.continueType === DIALOGUE_END_SETTING.EXIT_BUTTON,
        [activeBlock]
    );

    const isShowCountAnswer = useMemo(() => {
        if (
            activeBlock?.type === MULTI_TURN_PROMPT_ANSWER &&
            activeBlock?.data?.continueType === DIALOGUE_END_SETTING.NUMBER_OF_ENDS
        ) {
            return Number(activeBlock?.data?.quantityAnswer) - answerCount;
        }
        return 0;
    }, [activeBlock, answerCount]);

    const isEmbed = useMemo(() => {
        return ['embed', 'webview'].includes(type);
    }, [type]);

    useEffect(() => {
        scrollToBottom();
    }, [conversations, isShowNextBlockBtn]);

    const inputRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (!isDisableInput && inputRef.current) inputRef.current?.focus();
    }, [isDisableInput]);

    const nextChapter = () => {
        const currentIndex = chapters?.findIndex((chapter) => chapter.id === chapterId);
        if (currentIndex === -1 || currentIndex === (chapters?.length ?? 0) - 1) return;
        router.push(
            `/u/${nickname}/c/${contentId}/s/${chapters?.[currentIndex! + 1].id}${token ? `?token=${token}` : ''}`
        );
        router.refresh();
    };

    const onPurchase = () => {
        const previousUrl = window.location.href;
        setCookie(STRIPE_CALLBACK_URL, previousUrl);
        router.push('/purchase');
    };

    return (
        <>
            <AudioSettingModal />
            {!isEmbed && (
                <PurchaseRequiredModal
                    isOpen={purchaseRequired}
                    onClose={() => setPurchaseRequired(false)}
                    userId={userId}
                    checkCreator={checkCreator}
                    onPurchase={onPurchase}
                    aiFee={chapterDetail.chapter.aiFee}
                />
            )}
            <EneColorNotification isOpen={isShowEneColorNotification} />
            <audio autoPlay src={audioControl.source} ref={audioRef} muted onEnded={handleAudioEnded} />
            <div
                onClick={handleSkip}
                className={cn(
                    'bg-white pc:rounded-[20px] h-full w-full flex flex-col relative overflow-hidden pc:border pc:border-[#CAD8F5]',
                    {
                        'h-[100dvh]': isEmbed,
                    }
                )}
            >
                {isAllChapterLoading ? (
                    <div className="h-full flex items-center justify-center">
                        <div className="border-gray-300 h-20 w-20 animate-spin rounded-full border-4 border-t-blue-600" />
                    </div>
                ) : (
                    <>
                        {!isEmbed && (
                            <EndedChapterModal
                                isOpen={isEndedChapterModalOpen}
                                chapterId={chapterId}
                                userId={__uid__}
                                onClose={() => setIsOpenChapterModal(false)}
                                nextChapter={nextChapter}
                                checkCreator={checkCreator}
                                chapterNext={chapterNext}
                            />
                        )}

                        {/* {isEmbed ? (
                            // <HeaderEmbedChat
                            //     isOpenPermissionModal={isOpenPermissionModal}
                            //     audioSettings={audioSettings}
                            //     toggleMuted={toggleMuted}
                            // />
                            <></>
                        ) : (
                            <HeaderChat
                                chapterDetail={chapterDetail}
                                chapters={chapters}
                                nickname={nickname}
                                contentId={contentId}
                                chapterId={chapterId}
                                setIsDictaphone={setIsDictaphone}
                                isDictaphone={isDictaphone}
                                isStart={!isDisableInput}
                                setInputValue={setInputValue}
                                sendQuestion={sendQuestion}
                            />
                        )} */}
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
                            size="small"
                            chapterDetail={chapterDetail}
                            price={chapterPrice}
                            status={chapterStatus}
                            userName={__username__}
                            AIModelId={AIModelId}
                            type={type}
                            contentId={contentId}
                            nickname={nickname}
                        />

                        {/* ----------- Render conversations ----------- */}
                        {!isOpenPermissionModal && (
                            <div
                                className={cn('flex-1 flex flex-col relative')}
                                style={{
                                    backgroundColor:
                                        !background?.bgImg && background?.bgColor ? `${background.bgColor}` : undefined,
                                    backgroundImage: background?.bgImg ? `url(${background.bgImg})` : undefined,
                                    backgroundSize: background?.bgImg ? 'cover' : undefined,
                                    backgroundPosition: background?.bgImg ? 'center' : undefined,
                                }}
                            >
                                <div className="flex-1 relative">
                                    <div
                                        id="chat-wrapper"
                                        className={cn(
                                            'absolute top-0 left-0 right-0 bottom-0 py-5 px-5 overflow-hidden overflow-y-auto flex flex-col-reverse',
                                            {
                                                'bg-[rgba(0,0,0,.25)]': activeBlock?.type === POPUP,
                                            }
                                        )}
                                    >
                                        <Element name="bottom-chat"></Element>
                                        <div className="flex flex-col gap-y-4">
                                            {conversations.map((message, index) => (
                                                <MessageBlock
                                                    leftChar={leftChar}
                                                    centerChar={centerChar}
                                                    rightChar={rightChar}
                                                    {...message}
                                                    activeBlock={activeBlock}
                                                    nextBlock={nextBlock}
                                                    key={index}
                                                    username={__username__}
                                                />
                                            ))}

                                            {/* ----------- Render block types ----------- */}

                                            {/* Type: popup */}
                                            <PopupBlock
                                                block={activeBlock as Block}
                                                isOpen={activeBlock?.type === POPUP}
                                                onClose={nextBlock}
                                            />

                                            {/* Type: choice */}
                                            {!!choice && (
                                                <ChoiceBlock
                                                    activeMode={activeMode}
                                                    content={choice as ChoiceBlockType}
                                                    onChange={sendQuestion}
                                                    onEnded={() => {
                                                        setChoice(null);
                                                        nextBlock();
                                                    }}
                                                />
                                            )}

                                            {/* Type: number */}
                                            {!!number && <NumberBlock content={number} onChange={sendQuestion} />}

                                            {/* Type: delay */}
                                            {delay != null && (
                                                <DelayBlock
                                                    delay={delay}
                                                    onEnded={() => {
                                                        setDelay(null);
                                                        nextBlock();
                                                    }}
                                                />
                                            )}

                                            {/* Type: timer */}
                                            {!!timer && (
                                                <TimerBlock
                                                    activeBlockId={activeBlock?.id as string}
                                                    block={activeBlock as Block}
                                                    content={timer as TimerBlockType}
                                                    onEnded={() => {
                                                        nextBlock();
                                                        setTimer(null);
                                                    }}
                                                />
                                            )}
                                            {!!timeLeft && (
                                                <TimerTriggerBlock
                                                    duration={timeLeft as number}
                                                    onEnded={() => {
                                                        nextBlock();
                                                        setTimeLeft(0);
                                                    }}
                                                />
                                            )}

                                            {isPending && <Loading />}
                                        </div>
                                    </div>
                                </div>

                                {isShowNextBlockBtn && !isDisableInput && (
                                    <button
                                        onClick={() => {
                                            setIsDisableInput(true);
                                            nextBlock();
                                        }}
                                        className="text-sm font-bold px-6 py-4 rounded-md w-fit mx-auto mt-4"
                                        style={{
                                            backgroundColor: activeBlock?.data?.customTheme?.bgColor || '#c64a4a',
                                            color: activeBlock?.data?.customTheme?.textColor || 'white',
                                        }}
                                    >
                                        {activeBlock?.data?.endButtonLabel}
                                    </button>
                                )}

                                {isShowCountAnswer > 0 && (
                                    <button
                                        onClick={() => {
                                            setIsDisableInput(true);
                                            nextBlock();
                                        }}
                                        className="text-sm font-bold px-3 py-2 rounded-md w-fit mx-auto mt-4"
                                        style={{
                                            backgroundColor: '#c64a4a',
                                            color: 'white',
                                        }}
                                    >
                                        あと{isShowCountAnswer}回
                                    </button>
                                )}

                                {!isOpenPermissionModal && (
                                    <div className="p-5 mt-auto">
                                        {!isDisableInput && (
                                            <Input
                                                isDictaphone={isDictaphone}
                                                value={inputValue}
                                                placeholder={inputPlaceholder}
                                                onSubmit={() => sendQuestion(inputValue)}
                                                onChange={(e) => {
                                                    const msg = e.target.value;
                                                    setInputValue(msg);
                                                    if (!maxText || msg.length <= maxText) {
                                                        setErrMsg('');
                                                    } else {
                                                        setErrMsg(`${maxText}文字以内で入力してください`);
                                                    }
                                                }}
                                                error={errMsg}
                                            />
                                        )}
                                        {activeMode == CHAR_MODE && characters.length > 0 && (
                                            <CharacterList
                                                setLeftChar={setLeftChar}
                                                setCenterChar={setCenterChar}
                                                setRightChar={setRightChar}
                                                leftChar={leftChar}
                                                centerChar={centerChar}
                                                rightChar={rightChar}
                                                characters={characters}
                                                activeCharacter={activeCharacter}
                                                isEmbed={isEmbed}
                                            />
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
};

export default Conversation;
