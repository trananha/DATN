import React, {memo, useMemo} from "react";
import { Modal, notification, Form, Input, Button, DatePicker, Radio } from 'antd';
import moment from 'moment';


function ChangeProfile(props) {
    const dateFormat="DD-MM-YYYY"
    const data = {
        username: 'Lilly',
        fullname: 'Thanh Mai',
        phone: '234567',
        email: 'abc@gmail.com',
        birthday: '30-10-2021',
        gender: 'male',
        address: 'HCM',
    }
    const onFinish = (values) => {
        values = {
            ...values,
            birthday: values['birthdayDate']?.format(dateFormat),
            birthdayDate: ""
        }

        console.log(values);
        // props.onClose();
        // notification.success({
        //     message: 'Bạn đã chỉnh sửa thông tin thành công!',
        //   });
    }
    return (
    
        <Modal
            centered
            className="hide-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={600}
            title="Chỉnh sửa thông tin"
            footer={null}
        >
            
            <Form
                labelCol={{span: 6}}
                className="form-change-profile"
                onFinish={onFinish}
                initialValues={{
                    ...data,
                    birthdayDate: data['birthday']? moment(data['birthday'], dateFormat) : "" 
                }
                }

            >
                <Form.Item
                    label="Tên thành viên"
                    name="fullname"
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

                <Form.Item
                    label="Ngày sinh"
                    name="birthdayDate"
                >
                    <DatePicker
                        //defaultValue={dateValue(data.birthday)}
                        placeholder="Chọn ngày"
                        format={dateFormat}
                    />
                </Form.Item>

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
                        onClick={props.onClose}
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