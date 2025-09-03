import { PC_SCREEN_SIZE } from './src/constants/screen';
import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
                'gradient-linear': 'linear-gradient(to right,#DD8DFE, #5AB8F5)',
                'gradient-linear-1': 'linear-gradient(to right,#9736D1, #1FB8C4)',
            },
            screens: {
                sm: '640px',
                // => @media (min-width: 640px) { ... }
                md: '768px',
                // => @media (min-width: 768px) { ... }
                pc: `${PC_SCREEN_SIZE}px`,
                // => @media (min-width: 900px) { ... }
                lg: '1024px',
                // => @media (min-width: 1024px) { ... }
                xl: '1124px',
                // => @media (min-width: 1124px) { ... }
                '2xl': '1424px',
                // => @media (min-width: 1424px) { ... }
                '3xl': '1650px',
                // => @media (min-width: 1654px) { ... }
                '4xl': '1800px',
                // => @media (min-width: 1800px) { ... }
            },
            colors: {
                primary: '#54c1f9',
            },
            animation: {
              'x-shaking': 'x-shaking 0.3s',
            }
        },
    },
    plugins: [require('@tailwindcss/typography')],
};
export default config;
