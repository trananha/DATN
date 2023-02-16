import React, {memo, useState} from "react";
import { Select, DatePicker, Button, Row, Col, InputNumber } from "antd";
function Step3({changeStep}) {
    const fakeData = [
        {
            name: 'Bắp rang bơ',
            price: '20 000đ'
        },
        {
            name: 'Bắp rang bơ',
            price: '20 000đ'
        },
        {
            name: 'Bắp rang bơ',
            price: '20 000đ'
        },
        {
            name: 'Bắp rang bơ',
            price: '20 000đ'
        },
    ]
   
    return (
        <div className="step-3">
            Hihi
        </div>
    )
}

export default memo(Step3);