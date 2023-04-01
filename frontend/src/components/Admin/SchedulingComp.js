import React, {memo, useState, useEffect, useMemo, useContext} from "react";
import { Button, Form, Input, Select, notification, DatePicker} from 'antd';
import { getAllMovies } from "../../services/MoviesService";
import { createShowtimes } from "../../services/ShowtimeService";
import { UserContext } from "../UserProvider";
import dayjs from 'dayjs';
function SchedulingComp() {
    const {user} = useContext(UserContext);
    const token = user.token;
   
    const [movies, setMovies] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [startDayjs, setStartDayjs] = useState();
    console.log(startDayjs)

    const disabledDateStart = current => {
        return current && current < dayjs().endOf('day');
    }
    const disabledDateEnd = current => {
        return current && current < dayjs().endOf('day');
    }
    const handleScheduling = (data) => {
        const date = [startDate, endDate]
        
        const submit = {
            ...data,
            date: date && date.join(',')
        }
        console.log(submit)
        createShowtimes(submit, token)
            .then(result => {
                if (result.isSuccess) notification.success({message: 'Lập lịch chiếu thành công!'})
                //notification({message: 'Lập lịch chiếu thành công!'})
            })
    }

    useEffect(() => {
        getAllMovies()
            .then(result => {
                if (result.isSuccess) setMovies(result.data);
            })
    }, [])
    console.log(movies)
   
    
    return (
        <div className="main-content ">
            <div className="name-title">Lập lịch chiếu</div>
    <Form
                name="basic"
                labelCol={{span: 6}}
                className="form-contact form"
                style={{marginTop: 12}}
                onFinish={handleScheduling}
            >
                <Form.Item
                    label="Lập lịch từ ngày"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập ngày!'
                        }
                    ]}
                >
                    <DatePicker
                        format="DD-MM-YYYY"
                        disabledDate={disabledDateStart}
                        onChange={(date, dateString) => {
                            setStartDate(dateString);
                        }}
                    />
                    
                </Form.Item>
                <Form.Item
                    label="Đến ngày"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập ngày!'
                        }
                    ]}
                >
                    <DatePicker
                        format="DD-MM-YYYY"
                        disabledDate={disabledDateEnd}
                        onChange={(date, dateString) => setEndDate(dateString)}
                    />
                    
                </Form.Item>

                

                <Form.Item
                    label="Phim"
                    name="movies"
                >
                    <Select
                        options={movies.filter(item => item.num_save > 50).map(item => ({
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