import React, {memo, useEffect, useState, usememo} from "react";
import {Modal, Form, Input, TimePicker, Select, Button, notification} from "antd";
import { getAllMovies } from "../../services/MoviesService";
import { customShowtime } from "../../services/ShowtimeService";
import dayjs from 'dayjs';

function EditShowTime({isModalVisible, onClose, showtime, filter}) {
    const [timeString, setTimeString] = useState(showtime?.show_time || "");
    const [movies, setMovies] = useState([]);
    const data = {
        date: showtime.date,
        uid: showtime.uid,
        movie: showtime?.movie?.id || "",
        is_locked: true,
        room: showtime?.room?.name || "",
        branch: showtime?.room?.branch?.name || ""
    }
    
    const handleEditShowtime = (value) => {
        console.log(timeString)
        const submit = {
            uid: showtime.uid,
            movie_id: value.movie,
            time: timeString
        }
        customShowtime(submit)
            .then(result => {
                if (result.isSuccess) {
                    notification.success({message: 'Chỉnh sửa suất chiếu thành công'})
                    filter();
                }
            })
    }


    useEffect(() => {
        getAllMovies()
            .then(result => {
                if (result.isSuccess) setMovies(result.data)
            })
    }, [])
    return(
        <Modal
            width={600}
            footer={null}
            title="Thông tin suất chiếu"
            centered
            className="form"
            onCancel={onClose}
            open={isModalVisible}
        >
            <Form
                labelCol={{span: 6}}
                className="form-add-Room"
                onFinish={handleEditShowtime}
                initialValues={data}
            >
                <Form.Item
                    label="Mã suất chiếu"
                    name="uid"

                >
                    <Input disabled
                    />
                </Form.Item>
                <Form.Item
                    label="Ngày chiếu"
                    name="date"

                >
                    <Input disabled
                    />
                </Form.Item>
                <Form.Item
                    label="Phim"
                    name="movie"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên phim'
                        }
                    ]}
                >
                    <Select
                        options={movies.map(item => ({
                            value: item.id,
                            label: item.name
                        }))}
                        placeholder="Chọn phim để lập lịch"
                    />
                </Form.Item>
                <Form.Item
                    label="Giờ chiếu"
                    name="time"
                >
                    <TimePicker
                        format = 'HH:mm'
                        onChange={(time, timeString) => setTimeString(timeString)}

                    />
                </Form.Item>
                <Form.Item
                    label="Chi nhánh"
                    name="branch"
                    
                >
                    <Input disabled/>
                </Form.Item >
                <Form.Item
                    label="Phòng chiếu"
                    name="room"
                    
                >
                    <Input disabled/>
                </Form.Item>
                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        CẬP NHẬT
                    </Button>
                    <Button
                        type="secondary"
                        onClick={onClose}
                        className="cancel-btn"
                        
                    >
                        HỦY
                    </Button>
                </Form.Item>
                
            </Form>
        </Modal>
    )
}
export default memo(EditShowTime)