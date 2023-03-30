import React, {memo, useState} from "react";
import { Modal, notification, Form, Input, Button, Radio } from 'antd';
import AddImage from "./AddImage";

function ChangeProfile({onClose, isModalVisible, profile}) {
    const [attachment, setAttachment] = useState();
    const onFinish = (values) => {
       
        console.log(values);
        // onClose();
        // notification.success({
        //     message: 'Bạn đã chỉnh sửa thông tin thành công!',
        //   });
    }
    console.log(profile)
    return (
    
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title="Chỉnh sửa thông tin"
            footer={null}
        >
            <AddImage
                image={attachment}
                setAttachment={setAttachment}
            />
            
            <Form
                labelCol={{span: 6}}
                className="form-change-profile"
                onFinish={onFinish}
                initialValues={profile}

            >
                <Form.Item
                    label="Tên thành viên"
                    name="full_name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên thành viên!'
                        }
                    ]}
                >
                    <Input
                        placeholder="Nhập tên"
                    />
                </Form.Item>

                <Form.Item
                    label="Tên đăng nhập"
                    name="username"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên đăng nhập!'
                        }
                    ]}
                >
                    <Input
                        placeholder="Nhập tên đăng nhập"
                    />
                </Form.Item>
                <Form.Item
                    label="Nickname"
                    name="nick_name"
                  
                >
                    <Input
                        placeholder="Nhập nickname"
                    />
                </Form.Item>

                <Form.Item
                    label="Số điện thoại"
                    name="phone"
                >
                    <Input
                        placeholder="Nhập số điện thoại"
                    />
                </Form.Item>

                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập email!'
                        }
                    ]}
                >
                    <Input/>
                </Form.Item>

                {/* <Form.Item
                    label="Ngày sinh"
                    name="birthdayDate"
                >
                    <DatePicker
                        //defaultValue={dateValue(data.birthday)}
                        placeholder="Chọn ngày"
                        format={dateFormat}
                    />
                </Form.Item> */}

                <Form.Item
                    label="Giới tính"
                    name="gender"
                >
                    <Radio.Group>
                        <Radio value="male">Nam</Radio>
                        <Radio value="female">Nữ</Radio>
                        <Radio value="other">Khác</Radio>
                    </Radio.Group>
                </Form.Item>

                <Form.Item
                    label="Địa chỉ"
                    name="address"
                >
                    <Input/>
                </Form.Item>

                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        CHỈNH SỬA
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

export default memo(ChangeProfile);