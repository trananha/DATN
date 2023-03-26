import React, {memo, useContext, useState} from "react";
import { Button, Form, Input, Modal, DatePicker, notification} from 'antd';
import { addNews } from "../../services/NewsService";
function AddNews({isModalVisible, onClose, getNews}) {
    const [dateString, setDateString] = useState('');
    
    const changeDate = (date, dateString) => setDateString(dateString)

    const onFinish = (values) => {
        const submitValues = {
            ...values,
            date: dateString
        }
        console.log(submitValues)
        addNews(submitValues)
            .then(result => {
                if (result.isSuccess) {
                    notification.success({message: "Thêm tin tức thành công"})
                    getNews();
                    onClose();
                }
            })
    }
    return (
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title="Thêm tin tức"
            footer={null}
        >
           <Form
                labelCol={{span: 6}}
                className="form-add-News"
                onFinish={onFinish}
           >
                <Form.Item
                    label="Tên tiêu đề"
                    name="title"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên tiêu đề!'
                        }
                    ]}
                >
                    <Input.TextArea placeholder="Nhập tên tiêu đề"/>
                </Form.Item>
                <Form.Item
                    label="Tên tác giả"
                    name="author"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên tác giả!'
                        }
                    ]}
                >
                    <Input placeholder="Nhập tên tác giả"/>
                </Form.Item>

                <Form.Item
                    label="Ngày đăng"
                    name="date"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng chọn ngày đăng!'
                        }
                    ]}
                >
                    <DatePicker
                        placeholder="Chọn ngày"
                        onChange={changeDate}
                        format="DD-MM-YYYY"
                    />
                </Form.Item>
                <Form.Item
                    label="Nội dung"
                    name="content"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập nội dung!'
                        }
                    ]}
                >
                    <Input.TextArea placeholder="Nhập nội dung"/>
                </Form.Item>

                
                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        THÊM TIN TỨC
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

export default memo(AddNews);