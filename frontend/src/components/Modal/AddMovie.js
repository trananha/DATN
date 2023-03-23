import React, {memo, useEffect, useState} from "react";
import tags from "../../utils/tags";
import { Button, Form, Input, Modal, InputNumber, Select, notification } from 'antd';
import { addMovie } from "../../services/MoviesService";
function AddMovie({onClose, isModalVisible, type, movieData}) {
    const [movie, setMovie] = useState({})
    useEffect(() => {
        if (movieData) {
            console.log(movieData)
            setMovie({
                ...movieData,
                // tags: movieData.tags.map((item, index) => ({
                //     label: item.name,
                //     value: item,
                //     key: index
                // }))
            })
        }
    }, [])

    const onFinish = (data) => {
        const dataString = {
            ...data,
            tags: data.tags.join(',')
        }
        console.log(dataString)
        // addMovie(data)
        //     .then(result => console.log(result))
    }
    console.log(movie)
    return (
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title= {type === "add"? "Thêm phim": "Thông tin phim"}
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-movie"
                onFinish={onFinish}
                initialValues={({
                    ...movieData,
                    tags: movieData.tags.map((item) => item.tag.name)
                })}
           >
                <Form.Item
                    label="Tên phim"
                    name="name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên phim!'
                        }
                    ]}
                >
                    <Input placeholder="Nhập tên phim"/>
                </Form.Item>
                <Form.Item
                    label="Quốc gia"
                    name="country"
                >
                    <Input placeholder="Nhập quốc gia"/>
                </Form.Item>
             

                <Form.Item
                    label="Hãng sản xuất"
                    name="studio"
                >
                    <Input placeholder="Nhập tên hãng sản xuất"/>
                </Form.Item>

                <Form.Item
                    label="Diễn viên"
                    name="actors"
                >
                    <Input placeholder="Nhập tên diễn viên"/>
                </Form.Item>

                <Form.Item
                    label="Đạo diễn"
                    name="director"
                >
                    <Input placeholder="Nhập tên đạo diễn"/>
                </Form.Item>

                <Form.Item
                    label="Thời lượng"
                    name="duration"
                >
                    <InputNumber 
                        placeholder="Nhập thời lượng" 
                        min={0}
                        addonAfter="phút"
                    />
                </Form.Item>
                <Form.Item
                    label="Nội dung"
                    name="description"
                >
                    <Input.TextArea rows={3} placeholder="Nhập nội dung"/>
                </Form.Item>
                <Form.Item
                    label="Tags"
                    name="tags"
                >
                    <Select
                        mode="multiple"
                        allowClear
                        placeholder="Chọn một hoặc nhiều tags"
                        options={tags.map((item) => ({
                            label: item,
                            value: item,
                        }))}
                    />
                </Form.Item>
                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        {type === "add"? "THÊM PHIM" : "CẬP NHẬT"}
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

export default memo(AddMovie);