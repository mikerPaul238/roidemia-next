import { useEffect } from 'react';

const useOutsideClickHandler = (ref: any, callback: any) => {
    const handleClickOutside = (event: any) => {
        if (ref.current && !ref.current.contains(event.target)) {
            callback(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [ref, callback]);
};

export default useOutsideClickHandler;
