import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';

const HomeBanner = () => {
    return (
        <div className="container mt-3">
            <div className="homeBannerSection">
                <Swiper
                    slidesPerView={1}
                    spaceBetween={15}
                    navigation={true}
                    loop={false}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    modules={[Navigation, Autoplay]}
                    className="mySwiper"
                >
                    <SwiperSlide>
                        <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1749731651/Croma%20Assets/CMS/LP%20Page%20Banners/2025/Brand/Apple/June/13062025/HP%20Rotating_Main%20Banner/HP%20Rotating/HP_Rotating_Apple_MainBanner_12June2025_pggekd.jpg" className="w-100" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1750424174/Croma%20Assets/CMS/LP%20Page%20Banners/2025/HP%20Rotating%20Banners/June/21062025/Desktop/HP_Rotating_Vivo_21June2025_iohfdr.jpg" className="w-100" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1750481658/Croma%20Assets/CMS/LP%20Page%20Banners/2025/Sanity/HP/June/21062025/HP_Rotating_AC_21June2025_czinmo.jpg" className="w-100" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1750481660/Croma%20Assets/CMS/LP%20Page%20Banners/2025/Sanity/HP/June/21062025/HP_Rotating_Ref_21June2025_f4czz7.jpg" className="w-100" />
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
    );
};

export default HomeBanner;
