'use client';
import BannerService from '@/services/BannerService';
import { Banner } from '@/types/banner';
import { FC, useEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

interface Props {}

const BannerList: FC<Props> = ({}) => {
    const [banners, setBanners] = useState<Banner[]>([]);

    const fetchBannerList = async () => {
        await BannerService.getBanner().then(({ data }) => {
            setBanners(data?.banners || []);
        });
    };

    useEffect(() => {
        fetchBannerList();
    }, []);

    return (
        <>
            {banners && banners?.length > 0 && (
                <div className="pb-10 image-slider md:mt-20 lg:mt-0">
                    <Carousel
                        showThumbs={false}
                        showArrows={false}
                        showStatus={false}
                        infiniteLoop
                        emulateTouch
                        interval={3000}
                        autoPlay
                        swipeable
                    >
                        {banners?.map((banner) => (
                            <div
                                key={banner.id}
                                className="w-full aspect-[16/9] lg:max-h-[300px] select-none cursor-grab mt-[200px] lg:mt-0"
                            >
                                <img src={banner.url} alt="" className="w-full h-full object-contain " />
                            </div>
                        ))}
                    </Carousel>
                </div>
            )}
        </>
    );
};

export default BannerList;
