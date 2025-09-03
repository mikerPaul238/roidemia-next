'use client';
import Link from 'next/link';
import React from 'react';
import CubeIcon from '../Icons/CubeIcon';
import { useAppSelector } from '@/redux/store';
import { STRIPE_CALLBACK_URL } from '@/constants';
import { setCookie } from 'cookies-next';
import { formatNumber } from '@/utils/common';

interface Props {}

const CubeCurrent = ({}: Props) => {
    const cube = useAppSelector((state) => state.cubeReducer.cube);

    const handleClick = () => {
        const previousUrl = window.location.href;
        setCookie(STRIPE_CALLBACK_URL, previousUrl);
    };

    return (
        <Link href="/purchase" className="flex" onClick={handleClick}>
            <div className="w-[20px] h-[20px]">
                <CubeIcon />
            </div>

            <span className="ml-1 text-darkBlue font-bold my-auto">{formatNumber(cube) || 0}</span>
        </Link>
    );
};

export default CubeCurrent;
