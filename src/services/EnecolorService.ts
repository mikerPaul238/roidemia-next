import { EneColorQuestion } from '@/types/other';
import axios from 'axios';

interface AnswerEneColorParams {
    answer_name: string;
    score: number[];
    service_id: string;
    users_id: string;
}

const getQuestions = async () => {
    const { data } = await axios.get<{ question_contents: EneColorQuestion[] }>(
        `${process.env.NEXT_PUBLIC_API_ENECOLOR}/v1/enecolor_question`
    );

    return data;
};

const last = async (userId: string) => {
    const { data } = await axios.get(`${process.env.NEXT_PUBLIC_API_ENECOLOR}/v1/user/${userId}/last`);

    return data;
};

const answer = async (params: AnswerEneColorParams) => {
    const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_ENECOLOR}/v1/answer`, { ...params });

    return data;
};

const EnecolorService = {
    getQuestions,
    last,
    answer,
};

export default EnecolorService;
