// Listing.js
import Sidebar from "../../Components/Sidebar";
import Button from '@mui/material/Button';
import { IoIosMenu } from "react-icons/io";
import { PiDotsSixBold } from "react-icons/pi";
import { TbGridDots } from "react-icons/tb";
import { TfiLayoutGrid4Alt } from "react-icons/tfi";
import { FaAngleDown } from "react-icons/fa6";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState } from "react";
import ProductItem from "../../Components/ProductItem";

const Listing = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [productView, setProductView] = useState('four');

  const openDropdown = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <section className="product_Listing_Page">
      <div className="container">
        <div className="productListing d-flex">
          <Sidebar />

          <div className="content_right">
            <img
              src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1750424174/Croma%20Assets/CMS/LP%20Page%20Banners/2025/HP%20Rotating%20Banners/June/21062025/Desktop/HP_Rotating_Vivo_21June2025_iohfdr.jpg"
              className="w-100"
              style={{ borderRadius: '8px' }}
            />

            <div className="showBy mt-3 mb-3 d-flex align-items-center">
              <div className="d-flex align-items-center btnWrapper">
                <Button  onClick={() => setProductView('one')} className={productView === 'one' ? 'active' : ''}><IoIosMenu /></Button>
                
                <Button onClick={() => setProductView('three')} className={productView === 'three' ? 'active' : ''}><TbGridDots /></Button>
                <Button onClick={() => setProductView('four')} className={productView === 'four' ? 'active' : ''}><TfiLayoutGrid4Alt /></Button>
              </div>

              <div className="ml-auto showByFilter">
                <Button onClick={handleClick}>Show 9 <FaAngleDown /></Button>

                <Menu
                  className="w-100 showPerPageDropDown"
                  id="basic-menu"
                  anchorEl={anchorEl}
                  open={openDropdown}
                  onClose={handleClose}
                  slotProps={{
                    list: {
                      'aria-labelledby': 'basic-button',
                    },
                  }}
                >
                  {[10, 20, 30, 40, 50, 60, 70, 80, 90].map(n => (
                    <MenuItem key={n} onClick={handleClose}>{n}</MenuItem>
                  ))}
                </Menu>
              </div>
            </div>

            <div className="productListing">
              {[...Array(20)].map((_, i) => (
                <ProductItem key={i} itemView={productView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Listing;
