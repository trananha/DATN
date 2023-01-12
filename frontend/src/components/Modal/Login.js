import React, {memo, useContext, useState } from "react";
import { Modal, Input, notification,Button } from 'antd';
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
    const handleLogin = () => {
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
            className="login-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={400}
            okText="ĐĂNG NHẬP"
            cancelText="HỦY"
            onOk={handleLogin}
            footer={null}
        >
            <img src="/hcmut.png" alt="logo" />
            <h1>ĐĂNG NHẬP</h1>
            <div>
                <span className="title">Email</span>
                <input
                    
                    placeholder="Nhập email của bạn"
                    className="input-account"
                    onChange={(e) => setData({
                        ...data,
                        email: e.target.value
                    })}
                />
            </div>
            <div>
                <span className="title">Mật khẩu</span>
                <input
                    
                    placeholder="Nhập mật khẩu của bạn"
                    className="input-account"
                    onChange={(e) => setData({
                        ...data,
                        password: e.target.value
                    })}
                />
            </div>
            <span>Quên mật khẩu?</span>
            <Button 
                className="submit-btn"
                type="primary"
                onClick={handleLogin}
            >ĐĂNG NHẬP</Button>

        </Modal>
    )
}

export default memo(Login);