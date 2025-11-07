import React, {memo, useState} from "react";
import { Input, notification,Button, Form } from 'antd';
import { LockOutlined, MailOutlined} from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import OtpInput from 'react-otp-input';
import { activate } from "../../services/ProfileService";
function Activate() {
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');
    const handleSubmit = data => {
        if (!data.email.toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        ) ) {
            notification.error({
                message: 'Sai định dạng email'
            })
        } else if (data.password.length < 6) {
            notification.error({message: 'Mật khẩu phải có ít nhất 6 kí tự'})
        } else if (data.password !== data.re_password) {
            notification.error({message: 'Mật khẩu nhập lại phải trùng khớp'})
        } else if (!otp || otp.length < 6) {
            notification.error({message: 'Vui lòng nhập đủ 6 chữ số của OTP'})
        } else {
            const submitValues = {
                email: data.email,
                password: data.password,
                code: otp
            }
            activate(submitValues)
                .then(result => {
                    if (result.isSuccess) {
                        notification.success({message: "Kích hoạt tài khoản thành công! Vui lòng quay về trang đăng nhập"})
                    }
                    else {
                        notification.error({message: 'Kích hoạt tài khoản thất bại'})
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
                <h1>KÍCH HOẠT TÀI KHOẢN</h1>
                <span className="otp-message">Nhập mã xác thực được gửi đến email của bạn:</span>
                
                <div className="otp-wrapper">
                    <OtpInput
                        inputStyle={{
                            width: 40,
                            color: 'white',
                            fontSize: 24,
                            border: '1px solid #643d75',
                            margin: '0 4px',
                        }}
                        value={otp}
                        onChange={setOtp}
                        numInputs={6}
                        renderInput={(props) => <input {...props} />}
                    />

                </div>
                <Form
                    layout="vertical"
                    onFinish={handleSubmit}
                    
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
                            placeholder="Nhập email đã đăng kí"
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