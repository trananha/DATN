import React, {memo, useContext} from "react"
import { Modal, Input, notification,Button, Form } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../components/UserProvider";
function Login() {
    const navigate = useNavigate();
    const { signIn } = useContext(UserContext);
    const handleLogin = (data) => {
        console.log(data);

        if (!data.email.toLowerCase()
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
                        if (data.data?.author?.is_admin) navigate('/admin/movie', {replace: true})
                        else navigate('/', { replace: true })
                        notification.success({
                            message: 'Đăng nhập thành công!'
                        })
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
        <div className="layout-user">
            <div className="logo">
                <img src="./home.png" alt="home"/>
            </div>
            <div className="form login-modal">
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
                <div className="action">
                    <span>Chưa có tài khoản? 
                        <span 
                            className="hightlight"
                            onClick={() => navigate("/signup", {replace: false})}
                        >Đăng ký</span>
                    </span>
                </div>
            </div>
        </div>
    )
}
export default memo(Login);