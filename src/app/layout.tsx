import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/css/globals.css';
import dynamic from 'next/dynamic';
import { Toaster } from 'react-hot-toast';

const AuthProvider = dynamic(() => import('@/contexts/AuthProvider'), {
    ssr: false,
});

const ReduxProvider = dynamic(() => import('@/redux/Provider'), {
    ssr: false,
});

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Xroid β',
    description: 'AIメンターを「作れて、話せて、シェアできる」新時代の学校',
    openGraph: {
        type: 'website',
        title: 'Xroid β',
        description: 'AIメンターを「作れて、話せて、シェアできる」新時代の学校',
    },
};

export const viewport = {
    initialScale: 1,
    width: 'device-width',
    maximumScale: 1,
    userScalable: false,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body className={inter.className}>
                <ReduxProvider>
                    <AuthProvider>
                        {children}
                        <Toaster
                            toastOptions={{
                                style: {
                                    fontSize: '12px',
                                },
                            }}
                        />
                    </AuthProvider>
                </ReduxProvider>
            </body>
        </html>
    );
}
