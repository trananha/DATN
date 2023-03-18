import React, {memo, useState, useEffect, useMemo, useContext} from "react";
import { Button, Form, Input, Select, notification, InputNumber } from 'antd';
import { getAllMovies } from "../../services/MoviesService";
import { createShowtimes } from "../../services/ShowtimeService";
import { UserContext } from "../UserProvider";
import moment from 'moment';
function SchedulingComp() {
    const {user} = useContext(UserContext);
    const token = user.token;
   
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

    const handleScheduling = (data) => {
        console.log(data)
        createShowtimes(data, token)
            .then(result => {
                if (result.isSuccess) console.log(result.data)
            })
    }

    useEffect(() => {
        getAllMovies()
            .then(result => {
                if (result.isSuccess) setMovies(result.data);
            })
    }, [])
    
    const fakeMovies = [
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
                        onFinish={handleScheduling}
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
                                options={movies.map(item => ({
                                    value: item.id,
                                    label: item.name
                                }))}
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