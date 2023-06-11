import React, {memo, useState, useEffect, useContext} from "react";
import { Button, Form, Select, notification, DatePicker} from 'antd';
import { getAllMovies } from "../../services/MoviesService";
import { createShowtimes } from "../../services/ShowtimeService";
import { getAllBranchs } from "../../services/BranchService";
import { UserContext } from "../UserProvider";
import { compareDate } from "../../utils/function";
import dayjs from 'dayjs';
function Scheduling() {
    const {user} = useContext(UserContext);
    const token = user.token;
   
    const [movies, setMovies] = useState([]);
    const [branchs, setBranchs] = useState([]);
    const [startDate, setStartDate] = useState();
    const [endDate, setEndDate] = useState();

    const disabledDateStart = current => {
        return current && current < dayjs().endOf('day');
    }
    const disabledDateEnd = current => {
        return current && current < dayjs().endOf('day');
    }
    const handleScheduling = (data) => {
        if (!startDate) {
            notification.error({message: 'Vui lòng chọn ngày bắt đầu'})
        } else if (!endDate) {
            notification.error({message: 'Vui lòng chọn ngày kết thúc'})
        } else if (!compareDate(startDate, endDate)) {
            notification.error({message: 'Ngày không hợp lệ, vui lòng chọn lại'})
        } else {
            const parts = endDate.split('-');
            const formattedDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
            const enddate = new Date(formattedDate);

            const today = new Date();
            const sevenDayFuture = new Date();
            sevenDayFuture.setDate(today.getDate() + 7)

            if (enddate > sevenDayFuture) {
                notification.error({message: "Chỉ cho phép lập lịch trong vòng 7 ngày trở lại tính từ hôm nay"});
            } else {
                
                const date = [startDate, endDate]
                const submit = {
                    ...data,
                    branch_id: data.branch_id.join(','),
                    date: date && date.join(',')
                }
                createShowtimes(submit, token)
                    .then(result => {
                        if (result.isSuccess) notification.success({message: 'Lập lịch chiếu thành công!'})
                    })
                
            }






        }
        
    }

    useEffect(() => {
        getAllMovies()
            .then(result => {
                if (result.isSuccess) setMovies(result.data);
            })
        getAllBranchs()
            .then(result => {
                if (result.isSuccess) setBranchs(result.data);
            })
    }, [])
   
    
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
                    label="Chi nhánh"
                    name="branch_id"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng chọn chi nhánh!'
                        }
                    ]}
                >
                    <Select
                        options={branchs.map(item => ({
                            value: item.id,
                            label: item.name
                        }))}
                        mode="multiple"
                        placeholder="Chọn chi nhánh"
                    />
                </Form.Item> 

                

                <Form.Item
                    label="Phim"
                    name="movies"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng chọn ít nhất một phim!'
                        }
                    ]}
                >
                    <Select
                        options={movies.filter(item => item.num_save >= 50).map(item => ({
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
                        style={{marginTop: 100}}
                    >Lập lịch chiếu</Button>
                </Form.Item>
            </Form>
        

            
        </div>
    )
}

export default memo(Scheduling);