'use client';
import React, { useEffect, useMemo, useState } from 'react';
import CubeHistoryTable from './Partials/Table';
import { Form, Pagination, Select } from 'antd';
import { Button } from '@mui/material';
import { PaginationProps } from 'antd/lib';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import { CUBE_TRANSACTION_TYPE, CubeHistory, getTransactionLabel } from '@/constants/cubeHistory';
import CubeHistoryApi from '@/services/CubeHistory';
import { getCookie } from 'cookies-next';
import { COOKIE_XROID_ACCESS_TOKEN_KEY } from '@/constants';
import { useRouter } from 'next/navigation';

const { RangePicker } = DatePicker;
const dateFormat = 'YYYY/MM/DD';

export interface ListParamsCubeHistory {
    page?: number;
    size?: number;
    keyword?: string;
    startDate?: string;
    endDate?: string;
    type?: string;
}

const CubeHistoryList = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [pageCurrent, setPageCurrent] = useState<number>(1);
    const [pageSize, setPageSize] = useState<number>(20);
    const [total, setTotal] = useState<number>(0);
    const [dataSource, setDataSource] = useState<CubeHistory[]>([]);
    const [keyword, setKeyword] = useState<string>('');
    const [type, setType] = useState(null);
    const [date, setDate] = useState<any>({
        startDate: null,
        endDate: null,
    });
    const router = useRouter();
    const token = useMemo(() => {
        return getCookie(COOKIE_XROID_ACCESS_TOKEN_KEY) || '';
    }, []);

    useEffect(() => {
        if (!token) {
            router.push('/');
        }
    }, [token, router]);

    const [form] = Form.useForm();

    const handleReset = async () => {
        setKeyword('');
        setType(null);
        setDate({
            startDate: null,
            endDate: null,
        });
        form.resetFields();
        let params: ListParamsCubeHistory = {
            page: 1,
            size: 20,
        };
        try {
            setIsLoading(true);
            const response = await CubeHistoryApi.getList(params, token);
            const { items, totalItems, page, size } = response;
            setPageCurrent(page);
            setPageSize(size);
            setTotal(totalItems);
            setDataSource(items);
        } catch (error) {
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = async () => {
        try {
            setIsLoading(true);
            let params: ListParamsCubeHistory = {
                page: 1,
                size: pageSize,
            };

            if (keyword.trim()) params.keyword = keyword.trim();

            if (date.startDate && date.endDate) {
                params.startDate = date.startDate;
                params.endDate = date.endDate;
            }

            const response = await CubeHistoryApi.getList(params, token);
            const { items, totalItems, page, size } = response;
            setPageCurrent(page);
            setPageSize(size);
            setTotal(totalItems);
            setDataSource(items);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    const getData = async () => {
        try {
            setIsLoading(true);
            let params: ListParamsCubeHistory = {
                page: pageCurrent,
                size: pageSize,
            };

            const response = await CubeHistoryApi.getList(params, token);
            const { items, totalItems, page, size } = response;
            setPageCurrent(page);
            setPageSize(size);
            setTotal(totalItems);
            setDataSource(items);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChangeDate = (values: any) => {
        if (values) {
            const startDate = dayjs(values[0]).format(dateFormat);
            const endDate = dayjs(values[1]).format(dateFormat);
            if (startDate && endDate) {
                setDate({
                    startDate,
                    endDate,
                });
            }
        }
    };

    const typeOptions = useMemo(() => {
        return Object.values(CUBE_TRANSACTION_TYPE).map((value) => {
            return {
                value: value,
                label: getTransactionLabel(value),
            };
        });
    }, [CUBE_TRANSACTION_TYPE]);

    useEffect(() => {
        getData();
    }, [pageCurrent, pageSize]);

    const showTotal = (total: number) => `${total}件`;

    const onChangePage: PaginationProps['onChange'] = (page, pageSize) => {
        setPageCurrent(page);
        setPageSize(pageSize);
    };

    return (
        <div className="w-full px-5">
            <h3 className="my-5 font-bold text-white">キューブ履歴一覧</h3>
            <Form form={form} className="flex justify-center gap-5">
                {/* <Form.Item name="type">
                    <Select
                        className="w-[250px]"
                        size="large"
                        value={type}
                        onChange={setType}
                        options={typeOptions}
                        placeholder="アクションを選択してください"
                        allowClear
                    ></Select>
                </Form.Item> */}
                <Form.Item name="rangeDate">
                    <RangePicker format={dateFormat} className="w-[350px]" size="large" onChange={handleChangeDate} />
                </Form.Item>
            </Form>
            <div className="flex justify-center gap-5">
                <Button variant="contained" color="primary" className="normal-case w-[120px] " onClick={handleSearch}>
                    検索
                </Button>
                <Button variant="contained" color="inherit" className="normal-case w-[120px]" onClick={handleReset}>
                    リセット
                </Button>
            </div>
            <div className="flex justify-end items-center pb-2">
                <Pagination
                    className="mt-[16px]"
                    current={pageCurrent}
                    onChange={onChangePage}
                    total={total}
                    pageSize={pageSize}
                    showTotal={showTotal}
                />
            </div>
            <CubeHistoryTable dataSource={dataSource} loading={isLoading} page={pageCurrent} pageSize={pageSize} />
            <div className="flex justify-end pb-2">
                <Pagination
                    className="my-[10px]"
                    current={pageCurrent}
                    onChange={onChangePage}
                    total={total}
                    pageSize={pageSize}
                />
            </div>
        </div>
    );
};

export default CubeHistoryList;
