import React, {memo, useState} from "react";
import { Select, DatePicker, Button, Row, Col } from "antd";
function Step1({changeStep}) {
   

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
    const fakeData = [
        {
            branch: 'Chi nhánh 1',
            showtimes: [
                '17:00',
                '19:30',
                '22:00',
            ]
        },
        {
            branch: 'Chi nhánh 2',
            showtimes: [
                '09:30',
                '12:00',
                '14:30',
                '17:00',
                '19:30',
                '22:00',
            ]
        },
        {
            branch: 'Chi nhánh 3',
            showtimes: [
                '09:30',
                '12:00',
                '14:30',
                '17:00',
                '19:30',
                '22:00',
            ]
        },

    ]
    

    return (
        <Row gutter={12} className="step-1">
            <Col md={8} xs={24}><img src="/poster.jpg" alt="pic" className="box-shadow"/></Col>
            
            <Col md={16} xs={24} className="showtime">
                <div className="filter">
                    <Select
                        defaultValue="3"
                        style={{ width: 160 }}
                        options={branchs}
                    />
                    <DatePicker
                        placeholder="Chọn ngày"
                        className="select-date"
                    />
                    <Button
                        type="primary"

                    >Áp dụng</Button>

                </div>
                <div className="list-showtime border">
                    {
                        fakeData? <div className="showtimes">
                            {
                                fakeData.map((item, index) => 
                                    <div className="branch-item list-times" key={index}>
                                        <div className="branch-name">{item.branch}</div>
                                        <ul className="time">
                                            {item.showtimes.map((item, index) => <li key={index}>{item}</li>)}
                                        </ul>
                                    </div>
                                )
                            }
                        </div>
                        : <span>Hiện chưa có lịch chiếu cho phim</span>
                    }
                    <Button 
                        onClick={() => changeStep(1)}
                        type="primary"
                    >Kế tiếp</Button>
                </div>
            </Col>
        </Row>
    )
}

export default memo(Step1);