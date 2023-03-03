import React, {memo, useContext} from "react";
import { Modal, Input, notification,Button, Form } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserProvider";

function Login(props) {
    const navigate = useNavigate();
    const { signIn } = useContext(UserContext);
    const handleLogin = (data) => {
        console.log(data);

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
            signIn(data)
                .then(data => {
                    console.log(data)
                    if(data.isSuccess) {
                        navigate('/', { replace: true })
                        notification.success({
                            message: 'Đăng nhập thành công!'
                        })
                        props.onClose();
                    }
                    else {
                        notification.error({
                            message: 'Sai mật khẩu hoặc email',
                        });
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
            footer={null}
        >
            <img src="/logo.png" alt="logo" />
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
        </Modal>
    )
}

export default memo(Login);