import React, {memo } from "react";
import { Modal, Input, notification, Form, Button } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { signup } from "../../services/ProfileService";

function Signup(props) {
    const handleSignup = (data) => {
        console.log(data)
        if (data.password.length < 8) {
            notification.error({
                message: 'Mật khẩu cần ít nhất 8 kí tự hoặc chữ số'
            })
        } else if (!data.email.toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        ) ) {
            notification.error({
                message: 'Sai định dạng email'
            })
        } else {
            signup(data)
                .then(data => {
                    console.log(data);
                    if (data.isSuccess) {
                        notification.success({
                            message: 'Đăng kí tài khoản thành công!'
                        })
                        props.onClose();
                    } else {
                        console.log("Hihi")
                        notification.error({
                            message: 'Đăng kí tài khoản thất bại'
                        })
                    }
                })
        }
    }
    return (
        <Modal
            centered
            className="login-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={400}
            okText="ĐĂNG KÝ"
            cancelText="HỦY"
            onOk={handleSignup}
            footer={null}
        >
            <img src="/logo.png" alt="logo" />
            <h1>ĐĂNG KÝ</h1>
            <Form
                layout="vertical"
                onFinish={handleSignup}
                
           >
                <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập email'
                        }
                    ]}
                >
                    <Input 
                        size="large"
                        prefix={<MailOutlined/>}
                        placeholder="Nhập email"
                    />
                </Form.Item>
                <Form.Item
                    label="Tên đầy đủ"
                    name="full_name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên'
                        }
                    ]}
                >
                    <Input 
                        size="large"
                        prefix={<UserOutlined/>}
                        placeholder="Nhập tên đầy đủ"
                    />
                </Form.Item>
                <Form.Item
                    label="Tên đăng nhập"
                    name="nick_name"
                >
                    <Input 
                        size="large"
                        prefix={<UserOutlined/>}
                        placeholder="Nhập tên đăng nhập"
                    />
                </Form.Item>
                <Form.Item
                    label="Mật khẩu"
                    name="password"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập mật khẩu'
                        }
                    ]}
                >
                    <Input.Password 
                        size="large"
                        prefix={<LockOutlined/>}
                        placeholder="Nhập mật khẩu"
                    />
                </Form.Item>
                <Form.Item
                >
                    <Button
                        size="large"
                        type="primary"
                        htmlType="submit"
                        
                    >
                        ĐĂNG KÝ
                    </Button>
                </Form.Item>
           </Form>
        </Modal>
    )
}

export default memo(Signup);