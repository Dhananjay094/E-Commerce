import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import Button from '@mui/material/Button';
import { useState } from "react";

const QuantityBox = () => {
    const [inputVal, setInputVal] = useState(1);

    const minus = () => {
        // Ensure the quantity doesn't go below 1
        if (inputVal > 1) {
            setInputVal(inputVal - 1);
        }
    }

    const plus = () => {
        setInputVal(inputVal + 1);
    }

    // Handle direct input changes
    const handleChange = (e) => {
        const newValue = parseInt(e.target.value);
        // Only update if it's a valid number and at least 1
        if (!isNaN(newValue) && newValue >= 1) {
            setInputVal(newValue);
        } else if (e.target.value === '') {
            
            setInputVal(''); 
        }
    };

   
    const handleBlur = () => {
        if (inputVal === '' || isNaN(inputVal) || inputVal < 1) {
            setInputVal(1); 
        }
    };

    return (
        <div className='quantityDrop d-flex align-items-center'>
            <Button onClick={minus}><FaMinus /></Button>
            <input
                type='text'
                value={inputVal} // Make it a controlled component
                onChange={handleChange} // Handle changes from typing
                onBlur={handleBlur} // Handle when input loses focus
            />
            <Button onClick={plus}><FaPlus /></Button>
        </div>
    )
}

export default QuantityBox;