import React, {memo, useContext} from "react"
import { Input, notification, Form, Button } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import { signup } from "../../services/ProfileService";

function Signup() {
    const navigate = useNavigate();
    const handleSignup = (data) => {
        if (!data.email.toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        ) ) {
            notification.error({
                message: 'Sai định dạng email'
            })
        } else {
            signup(data)
                .then(data => {
                    if (data.isSuccess) {
                        navigate("/activate", {replace: false})
                    } else {
                        if (data.message == "[ErrorDetail(string='This account is actived', code='invalid')]") {
                            notification.error({message: 'Email đã được kích hoạt rồi, vui lòng nhập email khác'})
                        }
                    }
                })
        }
    }

    return (
        <div className="layout-user">
            <div className="logo">
                <img src="./home.png" alt="home"/>
            </div>
            <div className="form login-modal">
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
                        label="Biệt danh"
                        name="nick_name"
                    >
                        <Input 
                            size="large"
                            prefix={<UserOutlined/>}
                            placeholder="Nhập biệt danh"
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
export default memo(Signup);