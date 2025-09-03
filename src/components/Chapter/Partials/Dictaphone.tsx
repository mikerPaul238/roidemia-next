import React, { useEffect } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { TbHeadphonesOff } from 'react-icons/tb';
import { TbHeadphonesFilled } from 'react-icons/tb';

interface Props {
    isStart: boolean;
    onListening: (text: string) => void;
    onSubmit: (value: string) => void;
    setIsDictaphone: (value: boolean) => void;
    isDictaphone: boolean;
}

const Dictaphone = ({ onListening, onSubmit, isStart, setIsDictaphone, isDictaphone }: Props) => {
    const { transcript, listening, resetTranscript, finalTranscript, browserSupportsSpeechRecognition } =
        useSpeechRecognition();

    useEffect(() => {
        if (isDictaphone) onListening(transcript);
        else {
            SpeechRecognition.stopListening();
            resetTranscript();
        }
    }, [transcript, isDictaphone]);

    const startListening = () => {
        SpeechRecognition.startListening({ continuous: true, language: 'ja' });
    };

    useEffect(() => {
        if (isStart && isDictaphone) {
            startListening();
        } else {
            SpeechRecognition.stopListening();
            resetTranscript();
        }
    }, [isStart, isDictaphone]);

    useEffect(() => {
        if (finalTranscript && isDictaphone) {
            onSubmit(transcript);
            SpeechRecognition.stopListening();
            resetTranscript();
        }
    }, [finalTranscript, isDictaphone]);

    return (
        <>
            {browserSupportsSpeechRecognition && (
                <div onClick={() => setIsDictaphone(!isDictaphone)} className="cursor-pointer">
                    {isDictaphone ? (
                        <TbHeadphonesFilled className="text-primary" size={30} />
                    ) : (
                        <TbHeadphonesOff size={30} />
                    )}
                </div>
            )}
        </>
    );
};
export default Dictaphone;
