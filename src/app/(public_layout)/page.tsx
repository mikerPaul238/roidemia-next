import HeaderMobile from '@/components/Layout/HeaderMobile';
import NavigationBar from '@/components/Layout/NavigationBar';
import dynamic from 'next/dynamic';

const BannerList = dynamic(() => import('@/components/Home/BannerList'), {
    ssr: false,
});

const AndomList = dynamic(() => import('@/components/Home/AndomList'), {
    ssr: false,
});

const OtherList = dynamic(() => import('@/components/Home/OtherList'), {
    ssr: false,
});



export default async function Home() {
    try {

        return (
            <main className="max-w-full flex flex-col justify-center items-center lg:flex-row fixed top-[15px] left-0 right-0 bottom-0 overflow-y-auto lg:relative z-50 lg:z-0 pb-20 lg:pb-0">
                <HeaderMobile />
                <div className=" max-w-full lg:max-w-[1200px]">
                    <BannerList/>
                    <div className="">
                        <AndomList
                            title="オフィシャル・コンテンツ"

                        />
                        <OtherList
                            title="新着コンテンツ"
                        />
                    </div>
                </div>
                <NavigationBar />
            </main>
        );
    } catch (error) {
        console.error(error);
    }
}
