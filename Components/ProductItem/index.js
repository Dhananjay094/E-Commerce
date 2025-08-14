import Rating from "@mui/material/Rating";
import { TfiFullscreen } from "react-icons/tfi";
import Button from '@mui/material/Button';
import { IoIosHeartEmpty } from "react-icons/io";

import { useContext, useState } from "react";
import { MyContext } from "../../App"; // Import MyContext from App.js

const ProductItem = (props) => {

    const [isOpenProductModal, setisOpenProductModal] = useState(false);

    const context = useContext(MyContext);

    const viewProductDetails = (id) => {
        context.setisOpenProductModal(true);
    };

    return (
        <>
            <div className={`item ProductItem ${props.itemView}`}>
                <div className="imgWrapper">
                    <img
                        src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1744356696/Croma%20Assets/Communication/Mobiles/Images/309695_0_peotee.png?tr=w-640"
                        className="w-100"
                        alt="Product"
                    />

                    <span className="badge badge-primary discount-tag">28%</span>

                    <div className="actions">
                        <Button onClick={() => viewProductDetails(1)}><TfiFullscreen /></Button>
                        <Button><IoIosHeartEmpty /></Button>
                    </div>
                </div>

                <div className="info">
                    <h5>Apple iPhone 16 (128GB, Teal)</h5>
                    <span className="text-success d-block">In Stock</span>
                    <Rating
                        className="mt-2 mb-2"
                        name="read-only"
                        value={5}
                        readOnly
                        size="small"
                        precision={0.5}
                    />

                    <div className="d-flex">
                        <span className="oldPrice"> $848.90</span>
                        <span className="netPrice tex-danger ml-"> $800.00</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductItem;