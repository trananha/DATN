import React, {memo, useState, useEffect, useMemo} from "react";
import { Button, Form, Input, Select, notification, InputNumber } from 'antd';
import { getAllMovies } from "../../services/MoviesService";
import moment from 'moment';
function SchedulingComp() {
   
    const [movies, setMovies] = useState([]);

    const today = new Date();
    const startDateString = useMemo(() =>  {
        const startDate = new Date();
        startDate.setDate(today.getDate() + 7);
        return moment(startDate).format('DD-MM-YYYY')
    })
    const [endDateString, setEndDateString] = useState('');
    const handleChangeDate = (num_days) => {
        const endDate = new Date();
        endDate.setDate(today.getDate() + 7 + num_days - 1);
        setEndDateString(moment(endDate).format('DD-MM-YYYY'))
    }
    // useEffect = (() => {
    //     getAllMovies()
    //         .then(result => {
    //             if (result.isSuccess) setMovies(movies)
    //         })
    // }, [])
    
    const fakeMovies = [
        {
            value: 1,
            label: 'Conan Movie 4'
        },
        {
            value: 2,
            label: 'Conan Movie 4'
        },
        {
            value: 3,
            label: 'Conan Movie 4'
        },
        {
            value: 4,
            label: 'Conan Movie 4'
        }

    ]
   
    return (
        <div className="main-content ">
            <div className="name-title">LẬP LỊCH CHIẾU</div>
            <div className="range-date" style={{ color: "white"}}>
                <span>Từ: {startDateString}</span>
                <span> đến: {endDateString}</span>
            </div>
            <Form
                        name="basic"
                        labelCol={{span: 6}}
                        className="form-contact form"
                        style={{marginTop: 12}}
                        // onFinish={handleSendContact}
                    >
                        <Form.Item
                            label="Số ngày lập lịch"
                            name="num_days"
                        >
                            <InputNumber
                                placeholder="Nhập số ngày"
                                addonAfter="ngày"
                                min={1}
                                onChange={handleChangeDate}
                            />
                            
                        </Form.Item>

                        <Form.Item
                            label="Số suất chiếu một ngày"
                            name="num_showtimes"
                        >
                            <InputNumber
                                placeholder="Nhập số suất chiếu"
                                addonAfter="suất chiếu"
                                min={1}
                            />
                        </Form.Item>

                        <Form.Item
                            label="Phim"
                            name="movies"
                        >
                            <Select
                                options={fakeMovies}
                                mode="multiple"
                                placeholder="Chọn phim để lập lịch"
                            />
                        </Form.Item> 
                       
                        <Form.Item
                            wrapperCol={{offset: 6, span: 16}}
                        >
                            <Button
                                type="primary"
                                htmlType="submit"
                            >Lập lịch chiếu</Button>
                        </Form.Item>
                    </Form>

            
        </div>
    )
}

export default memo(SchedulingComp);