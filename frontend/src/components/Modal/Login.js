import React, {memo, useContext, useState } from "react";
import { Modal, Input, notification,Button, Form } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserProvider";

function Login(props) {
    const [data, setData] = useState({
        email: '',
        password: '',
    });
    const navigate = useNavigate();
    const { signIn } = useContext(UserContext);
    const handleLogin = (data) => {
        console.log(data);
        signIn(data)
            .then(data => {
                if(data.isSuccess) {
                    navigate('/', { replace: true })
                    notification.success({
                        message: 'Đăng nhập thành công!'
                    })
                    props.onClose();
                }
                else {
                    notification.error({
                        message: 'Đăng nhập thất bại',
                    });
                }
            })
    }

    return (
        <Modal
            centered
            className="login-modal form"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={360}
            okText="ĐĂNG NHẬP"
            cancelText="HỦY"
            onOk={handleLogin}
            footer={null}
        >
            <img src="/hcmut.png" alt="logo" />
            <h1>ĐĂNG NHẬP</h1>
            
           <Form
                layout="vertical"
                onFinish={handleLogin}
                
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
                        ĐĂNG NHẬP
                    </Button>
                </Form.Item>

           </Form>
          
            <span className="forgot-pass">Quên mật khẩu?</span>
            

        </Modal>
    )
}

export default memo(Login);