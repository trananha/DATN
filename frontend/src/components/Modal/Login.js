import React, {memo, useContext, useState } from "react";
import { Modal, Input, notification } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserProvider";

function Login(props) {
    const [data, setData] = useState({
        email: '',
        password: '',
    });
    const navigate = useNavigate();
    const { signIn } = useContext(UserContext);
    const handleLogin = () => {
        signIn(data)
            .then(data => {
                console.log(data);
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
            className="login-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={400}
            okText="ĐĂNG NHẬP"
            cancelText="HỦY"
            onOk={handleLogin}
        >
            <img src="/hcmut.png" alt="logo" />
            <h1>ĐĂNG NHẬP</h1>

            <Input
                prefix={<UserOutlined/>}
                placeholder="Nhập email của bạn"
                className="input-account"
                onChange={(e) => setData({
                    ...data,
                    email: e.target.value
                })}
            />
            <Input.Password
                prefix={<LockOutlined/>}
                placeholder="Nhập mật khẩu của bạn"
                className="input-account"
                onChange={(e) => setData({
                    ...data,
                    password: e.target.value
                })}
            />
            <span>Quên mật khẩu?</span>
            <span>Chưa có tài khoản? Tạo tài khoản mới</span>

        </Modal>
    )
}

export default memo(Login);