import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import { IoClose } from "react-icons/io5";
import Rating from "@mui/material/Rating";
import Slider from 'react-slick';
import { useContext, useRef } from 'react';
import InnerImageZoom from'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';

import QuantityBox from '../QuantityBox';
import { MyContext } from '../../App'; // <--- ADD THIS LINE to import MyContext


const ProductModal = (props) => {

    
    const zoomSliderBig = useRef();
    const zoomSlider = useRef();

    const context = useContext(MyContext); // MyContext is now defined

    var setting = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 1,
        fade: false,
        arrows: true
    };

    var settings2 = {
        dots: false,
        infinite: false,
        speed: 700,
        slidesToShow: 1,
        fade: false,
        arrows: false,
    };

    const goto = (index) =>{
        zoomSlider.current.slickGoTo(index);
        zoomSliderBig.current.slickGoTo(index);
    }


    return (
        <>
            {/* The 'open' prop of Dialog should be controlled by a state from the parent */}
            <Dialog open={props.isOpen} className="productModal" onClose={()=>context.setisOpenProductModal(false)}>
                <Button className='close_' onClick={()=>context.setisOpenProductModal(false)}><IoClose /></Button>
                <h4 className='mb-3 font-weight-bold'> Apple iPhone 16 (128GB, Teal)</h4> {/* */}
                <div className='d-flex align-items-center mr-4'>
                    <span>4000 off at Payment OTP page</span> {/* */}
                    
                </div>
                <Rating name="read-only" value={5} size="small" readOnly /> {/* */}

                <hr/>
                <div className='row mt-2 productDetailModal'>
                    <div className='col-md-5'>
                        <div className='productZoom'>
                            <Slider {...settings2} className='zoomSliderBig' ref={zoomSliderBig}
                            >
                                <div className='item'>
                                    <InnerImageZoom
                                    zoomType="hover" zoomScale={1}
                                    src={'https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356696/Croma%20Assets/Communication/Mobiles/Images/309695_0_peotee.png?tr=w-640'}/>
                                </div>

                                <div className='item'>
                                    <InnerImageZoom
                                    zoomType="hover" zoomScale={1}
                                    src={'https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356699/Croma%20Assets/Communication/Mobiles/Images/309695_1_k2b4e0.png?tr=w-640'}/>
                                </div>

                                <div className='item'>
                                    <InnerImageZoom
                                    zoomType="hover" zoomScale={1}
                                    src={'https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356703/Croma%20Assets/Communication/Mobiles/Images/309695_2_rcavww.png?tr=w-640'}/>
                                </div>

                                <div className='item'>
                                    <InnerImageZoom
                                    zoomType="hover" zoomScale={1}
                                    src={'https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356705/Croma%20Assets/Communication/Mobiles/Images/309695_3_txhqru.png?tr=w-640'}/>
                                </div>

                                <div className='item'>
                                    <InnerImageZoom
                                    zoomType="hover" zoomScale={1}
                                    src={'https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1743961758/Croma%20Assets/Communication/Mobiles/Images/309695_8_e4ctxx.png?tr=w-640'}/>
                                </div>
                            </Slider>
                        </div>

                        <Slider {...setting} className='zoomSlide' ref={zoomSlider}>
                            <div className='item'>
                                <img src={`https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356696/Croma%20Assets/Communication/Mobiles/Images/309695_0_peotee.png?tr=w-640`} className='w-100' onClick={()=> goto (0)}
                                />
                            </div>
                            <div className='item'>
                                <img src={`https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356699/Croma%20Assets/Communication/Mobiles/Images/309695_1_k2b4e0.png?tr=w-640`} className='w-100'onClick={()=> goto (1)}
                                />
                            </div>
                            <div className='item'>
                                <img src={`https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356703/Croma%20Assets/Communication/Mobiles/Images/309695_2_rcavww.png?tr=w-640`} className='w-100'onClick={()=> goto (2)}
                                />
                            </div>
                            <div className='item'>
                                <img src={`https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356705/Croma%20Assets/Communication/Mobiles/Images/309695_3_txhqru.png?tr=w-640`} className='w-100'onClick={()=> goto (3)}
                                />
                            </div>
                            <div className='item'>
                                <img src={`https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1743961758/Croma%20Assets/Communication/Mobiles/Images/309695_8_e4ctxx.png?tr=w-640`} className='w-100'onClick={()=> goto (4)}
                                />
                            </div>
                            
                        </Slider>
                    </div>
                    <div className='col-md-7'>
                        <div className='d-f;ex infor align-items-center mb-3'>
                            <span className='oldPrice lg mr-2'> $848.90</span>
                            <span className='netPrice text-danger lg'> $800.00</span>
                        </div>
                        <span className='badge bg-success'> IN STOCK</span>
                        <p className='mt-3'>iPhone 16, back exterior, Teal finish, advanced dual-camera system</p>

                        <div className='d-flex align-items-center'>
                            <QuantityBox/>
                            
                            <Button className='btn-blue btn-lg btn-big btn-round'> Add to Cart</Button>
                        </div>
                        
                    </div>
                    
                </div>
            </Dialog>
        </>
    );
};

export default ProductModal;