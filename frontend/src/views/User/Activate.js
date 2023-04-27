import React, {memo, useContext} from "react";
import { Modal, Input, notification,Button, Form } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";

function Activate() {
    const navigate = useNavigate();
    const handleSubmit = data => {
        if (data.password.length < 6) {
            notification.error({message: 'Mật khẩu phải có ít nhất 6 kí tự'})
        } else if (data.password !== data.re_password) {
            notification.error({message: 'Mật khẩu nhập lại phải trùng khớp'})
        } else {

        }
    }

    return (
        <div className="layout-user">
            <div className="logo">
                <img src="./home.png" alt="home"/>
            </div>
            <div className="form login-modal">
                <img src="/logo.png" alt="logo" />
                <h1>NHẬP MẬT KHẨU</h1>
                <Form
                    layout="vertical"
                    onFinish={handleSubmit}
                    
                >
                   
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
                        label="Nhập lại mật khẩu"
                        name="re_password"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập lại mật khẩu'
                            }
                        ]}
                    >
                        <Input.Password 
                            size="large"
                            prefix={<LockOutlined/>}
                            placeholder="Nhập lại mật khẩu"
                        />
                    </Form.Item>
                    <Form.Item
                    >
                        <Button
                            size="large"
                            type="primary"
                            htmlType="submit"
                            
                        >
                            KÍCH HOẠT TÀI KHOẢN
                        </Button>
                    </Form.Item>
            </Form>
                <div className="action">
                    <span>Đã có tài khoản? 
                        <span 
                            className="hightlight"
                            onClick={() => navigate("/login", {replace: false})}
                        >Đăng nhập</span>
                    </span>
                </div>
            </div>
        </div>
    )
}

export default memo(Activate);