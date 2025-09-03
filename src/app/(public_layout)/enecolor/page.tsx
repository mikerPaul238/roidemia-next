import { getUserId, getUsername } from '@/action/server';
import EneColor from '@/components/EneColor';
import EnecolorService from '@/services/EnecolorService';
import React from 'react';

const fetchQuestions = async () => {
    const result = await EnecolorService.getQuestions();
    return result?.question_contents || [];
};

const EneColorPage = async () => {
    const uid = getUserId();
    const username = getUsername();
    const questions = await fetchQuestions();

    return <EneColor userId={uid} userName={username} questions={questions} />;
};

export default EneColorPage;
