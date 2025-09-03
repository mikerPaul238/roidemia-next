'use client';

import { NAV_LINKS } from '@/constants/links';
import cn from '@/utils/cn';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavigationBar = () => {
    const pathname = usePathname();

    return (
        <div className="flex justify-around items-center fixed bottom-0 right-1 left-1 rounded-xl px-3 py-2 bg-[#282828] lg:hidden z-50">
            {NAV_LINKS.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={cn('flex flex-col gap-y-2 items-center', {
                        'text-[#d4d4d4]': pathname !== link.href,
                        'text-[#3E72DE]': pathname === link.href,
                    })}
                >
                    <span>{link.icon}</span>
                    <span className={cn('text-sm')}>{link.name}</span>
                </Link>
            ))}
        </div>
    );
};

export default NavigationBar;
