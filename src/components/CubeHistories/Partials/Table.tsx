import React, { useEffect } from 'react';
import { ColumnsType } from 'antd/es/table';
import { Table } from 'antd';
import dayjs from 'dayjs';
import classNames from 'classnames';
import { CubeHistory, getTransactionLabel, getTransactionMessage, PAY_TYPE } from '@/constants/cubeHistory';
import CubeIcon from '@/components/Icons/CubeIcon';
import { formatNumber, formatNumberV1 } from '@/utils/common';
import { useAppSelector } from '@/redux/store';
import { IUser } from '@/types/user';

export const PLAN_TYPES = {
    FREE: 'free',
    STARTER: 'starter',
    PRO: 'pro',
    ENTERPRISE: 'enterprise',
    ADMIN: 'admin',
};

interface Props {
    dataSource: CubeHistory[];
    loading: boolean;
    page: number;
    pageSize: number;
}
const CubeHistoryTable = ({ dataSource, loading, page, pageSize }: Props) => {
    const user = useAppSelector((state) => state.authReducer.user) || ({} as IUser);

    const columns: ColumnsType<any> = [
        {
            title: 'No',
            dataIndex: 'no',
            key: 'no',
            align: 'center',
            render: (_, __, index) => <span>{(page - 1) * (pageSize ? pageSize : 0) + index + 1}</span>,
            width: 70,
        },
        {
            title: 'スタジオ名',
            dataIndex: 'studio',
            key: 'studio',
            render: (_, record) => (
                <span className="text-xs">{record?.studio?.name ?? record?.studio?.authorName}</span>
            ),
        },
        {
            title: 'アクション名',
            dataIndex: 'type',
            key: 'type',
            render: (text, _) => <span>{getTransactionLabel(text)}</span>,
            hidden: true,
        },
        {
            title: '表示メッセージ',
            dataIndex: 'message',
            key: 'message',
            render: (_, record) => <div className="text-xs">{getTransactionMessage(record)}</div>,
        },
        // {
        //     title: 'プロンプトトークン数',
        //     dataIndex: 'promptTokenCount',
        //     key: 'promptTokenCount',
        //     align: 'center',
        // },
        // {
        //     title: '完了トークン数',
        //     dataIndex: 'completionTokenCount',
        //     key: 'completionTokenCount',
        //     align: 'center',
        // },
        {
            title: 'キューブの量',
            dataIndex: 'amount',
            key: 'amount',
            align: 'center',
            render: (_, record) => (
                <span
                    className={classNames('', {
                        'text-red-500': record.actionType == PAY_TYPE.paid,
                        'text-green-500': record.actionType == PAY_TYPE.charged,
                    })}
                >
                    {record.actionType == PAY_TYPE.charged ? '+' : '-'} {formatNumberV1(_)}
                </span>
            ),
            // sorter: (a, b) => Number(a.amount) - Number(b.amount),
        },
        {
            title: 'キューブ残数',
            dataIndex: 'updatedTotal',
            key: 'updatedTotal',
            align: 'center',
            hidden: [PLAN_TYPES.ENTERPRISE].includes(user?.customClaims?.plan),
            render: (value, __) => (
                <div className="flex  justify-start items-center gap-1">
                    <div className="w-[20px] h-[20px]">
                        <CubeIcon />
                    </div>
                    <span className="text-darkBlue font-bold ">{formatNumber(value)}</span>
                </div>
            ),
            // sorter: (a, b) => Number(a.updatedTotal) - Number(b.updatedTotal),
        },
        {
            title: '登録日時',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (text) => <span className="text-xs">{dayjs(text).format('YYYY/MM/DD HH:mm')}</span>,
            width: 150,
        },
    ];

    return (
        <Table
            rowKey="id"
            columns={columns}
            dataSource={dataSource}
            pagination={false}
            size={'small'}
            loading={loading}
            className="w-full"
        />
    );
};

export default CubeHistoryTable;
