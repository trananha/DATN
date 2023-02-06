import React, {memo, useState} from "react";
import { Select, DatePicker, Button } from "antd";
function Step1(props) {
   

    const branchs = [
        {
            value: '1',
            label: 'Chi nhánh 1',
        },
        {
            value: '2',
            label: 'Chi nhánh 2',
        },
        {
            value: '3',
            label: 'Tất cả chi nhánh',
        },
    ]
    

    return (
        <div className="step-1">
            <img src="/poster.jpg" alt="pic" className="box-shadow"/>
            <div className="showtime">
                <div className="filter">
                    <Select
                        defaultValue="3"
                        style={{ width: 160 }}
                        options={branchs}
                    />
                    <DatePicker
                        placeholder="Chọn ngày"
                    />
                    <Button
                        type="primary"

                    >Áp dụng</Button>

                </div>
                <div className="list-showtime border">

                </div>
            </div>
        </div>
    )
}

export default memo(Step1);