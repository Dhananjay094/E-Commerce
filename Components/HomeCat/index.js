import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import React from 'react';

const HomeCat = ()=> {
    return (
        <section className="homeCat">
            <div className="container">
            <h3 class="mb-3 hd">Featured Categories</h3>
                <Swiper
                    slidesPerView={10}
                    spaceBetween={0}
                    navigation={true}
                    slidesPerGroup={3}
                    modules={[Navigation]}
                    className="mySwiper"

                >
                    <SwiperSlide>
                        <div className='item text-center cursor'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/theme-image-1742896316670.png'/>
                            <h6>Google Pixel Store</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/TV-180x180-15-01-2019.png'/>
                            <h6>Television</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Laptop-180x180-15-01-2019.png'/>
                            <h6>Laptops</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Speaker-Headset-180x180-15-01-2019.png'/>
                            <h6>Headsets</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Watch-180x180-27-02-2020.png'/>
                            <h6>SmartWatches</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Mixer-Explore.png'/>
                            <h6>Mixer Grinders</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Explore-Our-Range-of-Products-Speakers-Soundbars.png'/>
                            <h6>Soundbars</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Microwave-Explore-HP-Section-Icon.png'/>
                            <h6>Microwaves</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Washing-Machine-180x180-15-01-2019.png'/>
                            <h6>Washing Machines</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Camera-180x180-15-01-2019.png'/>
                            <h6>Cameras</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Explore-Our-Range-of-Products-AC.png'/>
                            <h6>Air Conditioners</h6>
                        </div>
                    </SwiperSlide> 

                    <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/Explore-Our-Range-of-Products-Ref.png'/>
                            <h6>Refrigerators</h6>
                        </div>
                    </SwiperSlide>

                     <SwiperSlide>
                        <div className='item text-center'>
                            <img src='https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/iphone-pro-11-01.png'/>
                            <h6>SmartPhones</h6>
                        </div>
                    </SwiperSlide>  
                </Swiper>      
            </div>
        </section>
    )
}

export default HomeCat;