import { PREFIX_WEB_KEY } from '@/constants';
import _ from 'lodash';

/**
 * convert time string to seconds
 * @param {String} time - time string in format MM:SS
 * @return {Number} - time in seconds
 */
export const stringTimeToSeconds = (time: string): number => {
    const [minutes, seconds] = time.split(':').map(Number);
    return minutes * 60 + seconds;
};
/**
 * generate unique ID
 * @returns uuid
 */

export const uuid = (prefix: string = PREFIX_WEB_KEY) => {
    return prefix + Math.floor(Math.random() * Date.now());
};

export const formatNumber = (number: number) => {
    return _.toNumber(Math.floor(number)).toLocaleString();
};

export const formatNumberV1 = (number: number) => {
    return _.toNumber(number).toLocaleString();
};
