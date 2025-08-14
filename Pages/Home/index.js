import HomeBanner from "../../Components/HomeBanner";
import Button from '@mui/material/Button';
import { IoArrowForward } from "react-icons/io5";


import React, { useRef, useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';


import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import Rating from "@mui/material/Rating";
import { TfiFullscreen } from "react-icons/tfi";
import ProductItem from "../../Components/ProductItem";
import { IoIosHeartEmpty } from "react-icons/io";
import HomeCat from "../../Components/HomeCat"
import banner3 from '../../assets/images/banner3.jpg';
import newsLetterimg from '../../assets/images/coupon.png';
import { IoMailOutline } from "react-icons/io5";
import ProductModal from "../../Components/ProductModal";




const Home = (props) => {

    const [isOpenProductModal, setisOpenProductModal] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);

const viewProductDetails = (product) => {
    setSelectedProduct(product);
    setisOpenProductModal(true);
};




    return (
        <>
            <HomeBanner />
            <HomeCat />



            <section className="homeProducts">
                <div className="container">
                    <div className="row">

                        <div className="col-md-9 productRow ">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <div className="info">
                                    <h3 className="mb-0 hd">BEST SELLER</h3>
                                    <p className="text-light text-sml mb-0">Do not miss the current offers until the end of March</p>
                                </div>

                                <Button className="viewAllBtn ">View All <IoArrowForward /></Button>
                            </div>

                            <div className="product_row w-100 mt-4">
                                <Swiper
                                    slidesPerView={4}
                                    spaceBetween={0}
                                    navigation={true}

                                    modules={[Navigation]}
                                    className="mySwiper"
                                >
                                    <SwiperSlide>
                                        <ProductItem />
                                    </SwiperSlide>


                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1738250068/Croma%20Assets/Entertainment/Television/Images/306516_0_illijz.png?tr=w-640" className="w-100" />
                                                <span className="badge badge-primary">20%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>

                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>

                                            <div className="info">
                                                <h5> Google TV (43 inch) QLED 4K Ultra HD  </h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={0.5} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $323.27</span>
                                                    <span className="netPrice tex-danger ml-">$303.05</span>
                                                </div>
                                            </div>

                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1738250627/Croma%20Assets/Large%20Appliances/Air%20Conditioner/Images/268029_0_c4qgok.png?tr=w-640" className="w-100" />
                                                <span className="badge badge-primary">20%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>
                                            <div className="info">
                                                <h5>VOLTAS 183V Vectra Platina AC </h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={3} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $381.02</span>
                                                    <span className="netPrice tex-danger ml-"> $350.10</span>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1736342912/Croma%20Assets/Computers%20Peripherals/Laptop/Images/311425_0_tkybxp.png?tr=w-480" className="w-100" />
                                                <span className="badge badge-primary">15%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>
                                            <div className="info">
                                                <h5>HP Victus Intel Core i5 13th Gen Laptop (16GB, 512GB SSD)</h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={0.5} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $739.16</span>
                                                    <span className="netPrice tex-danger ml-"> $705.50</span>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1718781929/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/274633_0_oklp2x.png?tr=w-400" className="w-100" />
                                                <span className="badge badge-primary">20%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>
                                            <div className="info">
                                                <h5>JBL Quantum 810 Bluetooth</h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={0.5} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $57.68</span>
                                                    <span className="netPrice tex-danger ml-"> $53.60</span>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>

                                </Swiper>
                            </div>

                            <div className="d-flex align-items-center mt-5">
                                <div className="info w-75">
                                    <h3 className="mb-0 hd">NEW PRODUCTS</h3>
                                    <p className="text-light text-sml mb-0">New Products with updated Stock</p>
                                </div>

                                <Button className="viewAllBtn ml-auto">View All <IoArrowForward /></Button>
                            </div>

                            <div className="product_row ProductRow w-100 mt-4">
                                <Swiper
                                    slidesPerView={4}
                                    spaceBetween={0}
                                    navigation={true}
                                    sliderPerGroup={3}
                                    modules={[Navigation]}
                                    className="mySwiper"
                                >
                                    <SwiperSlide>
                                        <ProductItem />
                                    </SwiperSlide>


                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1738250068/Croma%20Assets/Entertainment/Television/Images/306516_0_illijz.png?tr=w-640" className="w-100" />
                                                <span className="badge badge-primary">20%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>

                                            <div className="info">
                                                <h5> Google TV (43 inch) QLED 4K Ultra HD  </h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={0.5} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $323.27</span>
                                                    <span className="netPrice tex-danger ml-">$303.05</span>
                                                </div>
                                            </div>

                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1738250627/Croma%20Assets/Large%20Appliances/Air%20Conditioner/Images/268029_0_c4qgok.png?tr=w-640" className="w-100" />
                                                <span className="badge badge-primary">20%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>
                                            <div className="info">
                                                <h5>VOLTAS 183V Vectra Platina AC </h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={3} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $381.02</span>
                                                    <span className="netPrice tex-danger ml-"> $350.10</span>
                                                </div>
                                            </div>
                                        </div>

                                    </SwiperSlide>

                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1736342912/Croma%20Assets/Computers%20Peripherals/Laptop/Images/311425_0_tkybxp.png?tr=w-480" className="w-100" />
                                                <span className="badge badge-primary">15%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>
                                            <div className="info">
                                                <h5>HP Victus Intel Core i5 13th Gen Laptop (16GB, 512GB SSD)</h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={0.5} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $739.16</span>
                                                    <span className="netPrice tex-danger ml-"> $705.50</span>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>

                                    <SwiperSlide>
                                        <div className="item productItem">
                                            <div className="imgWrapper">
                                                <img src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1718781929/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/274633_0_oklp2x.png?tr=w-400" className="w-100" />
                                                <span className="badge badge-primary">20%</span>

                                                <div className="actions">
                                                    <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                                                    <Button><IoIosHeartEmpty /></Button>
                                                </div>
                                            </div>
                                            <div className="info">
                                                <h5>JBL Quantum 810 Bluetooth</h5>
                                                <span className="text-success d-block">In Stock</span>
                                                <Rating className="mt-2 mb-2" name="read-only" value={5} readOnly size="small" precision={0.5} />

                                                <div className="d-flex">
                                                    <span className="oldPrice"> $57.68</span>
                                                    <span className="netPrice tex-danger ml-"> $53.60</span>
                                                </div>
                                            </div>
                                        </div>

                                    </SwiperSlide>

                                </Swiper>
                            </div>


                            <div className=" d-flex flex-coloumn bannerSec">
                                <div className="centerBannerSec mt-5">
                                    <img src={banner3} alt="Gaming Banner" className="img-fluid rounded" />
                                </div>


                            </div>




                        </div>
                    </div>
                </div>
                {isOpenProductModal === true && <ProductModal />}
            </section>

            <section className="newsLetterSection mt-3 mb-3 d-flex align-items-center">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <p className="text-white mb-1"> $20 Discount for your first order</p>
                            <h3 className="text-white"> Join our newsletter and get....</h3>
                            <p className="text-light">Join our Email subscription now to get updates on <br /> promotion and coupons.</p>


                            <form>
                                <IoMailOutline />
                                <input type="text" placeholder="Your Email Address" />
                                <Button>Subscribe</Button>
                            </form>
                        </div>

                        <div className="col-md-6">
                            <img src={newsLetterimg} />
                        </div>
                    </div>
                </div>
            </section>




        </>
    )
};
export default Home;