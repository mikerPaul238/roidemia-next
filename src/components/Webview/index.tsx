'use client';
import { FC, useEffect } from 'react';
import Conversation, { ConversationProps } from '../Chapter/Conversation';
import { useDispatch } from 'react-redux';
import { setUser } from '@/redux/features/authSlice';

interface WebviewPageProps extends ConversationProps {
    userInfo?: any;
}

const WebviewPage: FC<WebviewPageProps> = ({ userInfo, ...props }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (userInfo) {
            dispatch(setUser(userInfo));
            return;
        }
    }, []);

    return <Conversation {...props} />;
};

export default WebviewPage;
