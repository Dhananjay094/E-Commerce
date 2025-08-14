import { FaMobileAlt } from "react-icons/fa";
import { CiDeliveryTruck } from "react-icons/ci";
import { CiDiscount1 } from "react-icons/ci";
import { CiDollar } from "react-icons/ci";
import { Link } from "react-router-dom";
import { FaYoutube } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";



const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="topInfo row">
                    <div className="col d-flex align-items-center">
                        <span><FaMobileAlt/></span>
                        <span className="ml-2">Everyday New Products</span>
                    </div>
                     <div className="col d-flex align-items-center">
                        <span><CiDeliveryTruck/></span>
                        <span className="ml-2">Free Delivery for $600</span>
                    </div>
                     <div className="col d-flex align-items-center">
                        <span><CiDiscount1/></span>
                        <span className="ml-2">Daily Mega Discount</span>
                    </div>
                     <div className="col d-flex align-items-center">
                        <span><CiDollar/></span>
                        <span className="ml-2">Best Price on the Market</span>
                    </div>
                </div>



                <div className="row mt-5 linksWrap">
                    <div className="col">
                        <h5>PRODUCT CATEGORIES</h5>
                        <ul>
                            <li><Link to="#">SMARTPHONES</Link></li>
                            <li><Link to="#">LAPTOPS</Link></li>
                            <li><Link to="#">DSLR CAMERAS</Link></li>
                            <li><Link to="#">TELEVISIONS</Link></li>
                            <li><Link to="#">AIR CONDITIONER</Link></li>
                            <li><Link to="#">REFRIGERATOR</Link></li>
                            <li><Link to="#">KITCHEN APPLICANCES</Link></li>
                            <li><Link to="#">ACCESSORIES</Link></li>
                        </ul>
                    </div>

                     <div className="col">
                        <h5>SITE INFO</h5>
                        <ul>
                            <li><Link to="#">ABOUT OUR WEBSITE</Link></li>
                            <li><Link to="#">TERMS OF USE</Link></li>
                            <li><Link to="#">DISCLAIMER</Link></li>
                            <li><Link to="#">PRIVACY POLICY</Link></li>
                            <li><Link to="#">UNBOXED</Link></li>
                            <li><Link to="#">GIFT CARD</Link></li>
                            <li><Link to="#">WEB E-STAR</Link></li>
                            
                        </ul>
                    </div>

                     <div className="col">
                        <h5>RESOURCE CENTER</h5>
                        <ul>
                            <li><Link to="#">BUYING GUIDES</Link></li>
                            <li><Link to="#">MANUALS</Link></li>
                            <li><Link to="#">HOW To's</Link></li>
                            <li><Link to="#">COMPARE PRODUCTS</Link></li>
                            <li><Link to="#">NEARESR STORE</Link></li>
                            
                        </ul>
                    </div>

                     <div className="col">
                        <h5> POLICIES</h5>
                        <ul>
                            <li><Link to="#">TERM OF USE</Link></li>
                            <li><Link to="#">FASQs</Link></li>
                            <li><Link to="#">CANCELLATION AND RETURN POLICY</Link></li>
                            <li><Link to="#">PRICING & PAYMENTS POLICY</Link></li>
                            <li><Link to="#">PRIVACY POLICY</Link></li>
                            <li><Link to="#">E-WASTE RECYCLING POLICY</Link></li>
                            <li><Link to="#">EMI AND ADDITIONAL CASHBACK T&C</Link></li>
                            <li><Link to="#">CAUTION NOTICE</Link></li>
                        </ul>
                    </div>
                </div>


                <div className="copyright mt-3 pt-3 pb-3 d-flex">
                    <p className="mb-0">Copyright © 2025. All rights reserved</p>
                    <ul className="list list-inline ml-auto mb-0">
                        <li className="list-inline-item">
                            <Link to="#">< FaYoutube/></Link>
                        </li>

                        <li className="list-inline-item">
                            <Link to="#">< FaFacebookSquare/></Link>
                        </li>

                        <li className="list-inline-item">
                            <Link to="#">< FaSquareInstagram/></Link>
                        </li>

                        <li className="list-inline-item">
                            <Link to="#">< FaLinkedin/></Link>
                        </li>

                        <li className="list-inline-item">
                            <Link to="#">< FaSquareXTwitter/></Link>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;