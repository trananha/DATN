import React, {memo, useContext, useState } from "react";
import { Modal, Input, notification, Form, Button } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";

function Signup(props) {
    const navigate = useNavigate();
    const handleSignup = (value) => {
        console.log(value)
        // signIn(data)
        //     .then(data => {
        //         console.log(data);
        //         if(data.isSuccess) {
        //             navigate('/', { replace: true })
        //             notification.success({
        //                 message: 'Đăng nhập thành công!'
        //             })
        //             props.onClose();


        //         }
        //         else {
        //             notification.error({
        //                 message: 'Đăng nhập thất bại',
        //             });
        //         }
        //     })
    }
    return (
        <Modal
            centered
            className="login-modal form"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={360}
            okText="ĐĂNG KÝ"
            cancelText="HỦY"
            onOk={handleSignup}
            footer={null}
        >
            <img src="/hcmut.png" alt="logo" />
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
                    label="Tên đăng nhập"
                    name="username"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên đăng nhập'
                        }
                    ]}
                >
                    <Input 
                        size="large"
                        prefix={<UserOutlined/>}
                        placeholder="Nhập tên"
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