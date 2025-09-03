'use client';

import EneColorBlock from '@/components/BlockTypes/EneColorBlock';
import MessageBlock from '@/components/Chapter/Partials/MessageBlock';
import AudioSettingModal from '@/components/Common/AudioSettingModal';
import LoadingUI from '@/components/LoadingUI';
import { Loading } from '@/components/UI';
import { CHAR_MODE } from '@/constants/blockTypes';
import { DEFAULT_CHARACTER } from '@/constants/character';
import { DEFAULT_AUDIO_SETTINGS } from '@/constants/embed';
import { DEFAULT_TEXT_LIST, GOODBYE_TEXT_LIST } from '@/constants/enecolor';
import { CHARACTER_AUDIO_SETTINGS } from '@/constants/localStorageKeys';
import EnecolorService from '@/services/EnecolorService';
import { CharacterBlock } from '@/types/character';
import { AudioControl } from '@/types/embed';
import { Message, MessageType } from '@/types/message';
import { EneColorQuestion } from '@/types/other';
import { getCharacterVoice } from '@/utils';
import { convertBotMessage, convertUserMessage } from '@/utils/chat';
import delay from '@/utils/delay';
import { calculateScore, convertEneColorResult } from '@/utils/eneColor';
import { Button } from 'antd';
import { cloneDeep } from 'lodash';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FC, useEffect, useRef, useState } from 'react';
import { FaChevronLeft } from 'react-icons/fa';
import { Element, scroller } from 'react-scroll';
import { useLocalStorage } from 'usehooks-ts';
import Graph16Block from '../BlockTypes/Graph16Block';

interface EneColorProps {
    userId: string;
    userName: string;
    questions: EneColorQuestion[];
}

const EneColor: FC<EneColorProps> = ({ userId, userName, questions }) => {
    const router = useRouter();
    const [isStarted, setIsStarted] = useState(false);
    const [isInitialing, setIsInitialing] = useState(false);
    const [isPending, setIsPending] = useState(false);
    const [isDone, setIsDone] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [eneColorResult, setEneColorResult] = useState<(number[] & { length: 16 }) | null>(null);

    const [audioSettings, setAudioSettings] = useState(DEFAULT_AUDIO_SETTINGS);
    const [audioControl, setAudioControl] = useState<AudioControl>({
        isPlaying: false,
        source: '',
    });
    const [characterAudioSetting] = useLocalStorage(CHARACTER_AUDIO_SETTINGS, {});

    const [eneColorAnswers, setEneColorAnswers] = useState<number[]>([]);

    const [conversations, setConversations] = useState<Message[]>([]);
    const [activeEneColorId, setActiveEneColorId] = useState<string>('');
    const [isShowSlider, setIsShowSlider] = useState(false);

    const audioRef = useRef<HTMLAudioElement>(null);

    if (audioRef.current) {
        audioRef.current.volume = audioSettings.volume / 100;
    }

    useEffect(() => {
        if (audioControl.source && audioRef.current) {
            audioRef.current.onloadeddata = () => {
                handlePlay();
            };
        }
    }, [audioControl.source]);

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

    const handleSkip = () => {
        if (isDone) {
            router.push('/');
        }

        if (isExpanded) {
            setIsExpanded(false);

            scrollToBottom();

            handleVoice(DEFAULT_CHARACTER, GOODBYE_TEXT_LIST[0].replace('{name}', userName));
        }

        if (audioRef.current?.src && audioControl.source) {
            audioRef.current.src = '';
            handleAudioEnded?.();
        }
    };

    const init = async () => {
        setIsStarted(true);
        setIsInitialing(true);
        handleVoice(DEFAULT_CHARACTER, DEFAULT_TEXT_LIST[0].replace('{name}', userName));
        setIsInitialing(false);
    };

    const setAudioUrl = (url: string) => {
        setAudioControl((prev) => ({
            ...prev,
            source: url,
        }));
    };

    const scrollToBottom = () => {
        scroller.scrollTo('bottom-chat', {
            duration: 800,
            delay: 0,
            containerId: 'chat-wrapper',
            smooth: 'easeInOutQuart',
        });
    };

    const handleAudioEnded = () => {
        scrollToBottom();
        setAudioUrl('');

        const lastMessage = conversations[conversations.length - 1];

        switch (lastMessage.content) {
            case DEFAULT_TEXT_LIST[0]:
                handleVoice(DEFAULT_CHARACTER, DEFAULT_TEXT_LIST[1].replace('{name}', userName));
                break;

            case DEFAULT_TEXT_LIST[1]:
                setActiveEneColorId(questions[0]?.id);
                handleVoice(DEFAULT_CHARACTER, questions[0]?.content);
                break;

            case GOODBYE_TEXT_LIST[0].replace('{name}', userName):
                handleVoice(DEFAULT_CHARACTER, GOODBYE_TEXT_LIST[1].replace('{name}', userName));
                break;

            case GOODBYE_TEXT_LIST[1].replace('{name}', userName):
                handleVoice(DEFAULT_CHARACTER, GOODBYE_TEXT_LIST[2].replace('{name}', userName));
                break;

            case GOODBYE_TEXT_LIST[2].replace('{name}', userName):
                setIsDone(true);
                break;

            case GOODBYE_TEXT_LIST[3]?.replace('{name}', userName):
                break;

            default:
                setIsShowSlider(true);
        }
    };

    const handleVoice = (character: CharacterBlock, message: string = '', isOpenAi: boolean = false) => {
        if (!message.length) {
            return;
        }

        const conversation = convertBotMessage({ message, character, isOpenAi });

        setConversations((prev) => [...prev, conversation]);

        if (audioSettings.muted || !character?.isVoice) {
            handleAudioEnded();
        } else {
            setAudioUrl(
                getCharacterVoice({
                    text: message,
                    character,
                })
            );
        }
    };

    const handleAnswerEneColor = async (value: number) => {
        setIsShowSlider(false);

        const newEneColorAnswer = [...eneColorAnswers, value];

        setEneColorAnswers(newEneColorAnswer);

        const userAnswer = convertUserMessage({ message: value.toString() });

        setConversations((prev) => [...prev, userAnswer]);

        await delay(300);

        const nextEneColorQuestion = questions?.find((question) => Number(question.id) > Number(activeEneColorId));

        if (nextEneColorQuestion) {
            setActiveEneColorId(nextEneColorQuestion?.id as string);

            handleVoice(DEFAULT_CHARACTER, nextEneColorQuestion?.content);
        } else {
            setIsPending(true);
            const score = calculateScore(newEneColorAnswer, questions);
            setActiveEneColorId('');
            const response = await EnecolorService.answer({
                answer_name: 'mentoroid_app',
                service_id: '1',
                score,
                users_id: userId,
            });
            setIsPending(false);

            setIsExpanded(true);

            const result = convertEneColorResult(response?.uqa?.score16);

            setEneColorResult(result);

            const eneColorResult: Message = {
                type: MessageType.GRAPH,
                graphData: result,
                createdAt: new Date().toISOString(),
            };

            setConversations((prev) => [...prev, eneColorResult]);
        }
        scrollToBottom();
    };

    if (!isStarted) {
        return (
            <div className="h-full flex items-center justify-center">
                <Button onClick={init} size="large">
                    スタート
                </Button>
            </div>
        );
    }

    if (isInitialing) {
        return <LoadingUI />;
    }

    return (
        <>
            <AudioSettingModal />
            <audio autoPlay src={audioControl.source} ref={audioRef} muted onEnded={handleAudioEnded} />
            <main
                onClick={handleSkip}
                className="pt-7 max-w-[760px] mx-auto h-full flex flex-col relative px-8 pc:px-0 cursor-pointer pc:cursor-default"
            >
                <Link href={'/'} className="pc:hidden flex items-center gap-x-1 -translate-y-2 text-black">
                    <FaChevronLeft />
                    <span className="text-sm">戻る</span>
                </Link>

                {isExpanded && eneColorResult && (
                    <div className="z-30 w-full h-full flex justify-center items-center mx-auto px-10 pc:px-28 absolute top-0 left-0 right-0 bottom-0 bg-white">
                        <div className="max-w-[550px] mx-auto">
                            <Graph16Block data={eneColorResult} />
                        </div>
                    </div>
                )}

                <div className="flex-1 relative">
                    <div
                        id="chat-wrapper"
                        className="absolute top-0 left-0 right-0 bottom-0 overflow-hidden overflow-y-auto"
                    >
                        <div className="flex flex-col gap-y-4 pb-4">
                            {conversations.map((message, index) => (
                                <MessageBlock
                                    {...message}
                                    activeMode={CHAR_MODE}
                                    activeBlock={null}
                                    nextBlock={null}
                                    key={index}
                                />
                            ))}

                            {isPending && <Loading />}
                        </div>
                        <Element name="bottom-chat"></Element>
                    </div>
                </div>
                <EneColorBlock isOpen={isShowSlider} onSendAnswer={handleAnswerEneColor} />
            </main>
        </>
    );
};

export default EneColor;
