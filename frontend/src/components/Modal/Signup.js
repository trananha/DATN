import React, {memo, useContext, useState } from "react";
import { Modal, Input, notification } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";

function Signup(props) {
    const [data, setData] = useState({
        full_name: '',
        nick_name: '',
        email: '',
        password: '',
    });
    const navigate = useNavigate();
    const handleSignup = () => {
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
            className="login-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={400}
            okText="ĐĂNG KÝ"
            cancelText="HỦY"
            onOk={handleSignup}
        >
            <img src="/hcmut.png" alt="logo" />
            <h1>ĐĂNG KÝ</h1>

            <Input
                prefix={<UserOutlined/>}
                placeholder="Nhập tên đầy đủ của bạn"
                className="input-account"
                onChange={(e) => setData({
                    ...data,
                    full_name: e.target.value
                })}
            />
             <Input
                prefix={<UserOutlined/>}
                placeholder="Nhập biệt danh của bạn"
                className="input-account"
                onChange={(e) => setData({
                    ...data,
                    nick_name: e.target.value
                })}
            />

            <Input
                prefix={<MailOutlined/>}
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
           
        </Modal>
    )
}

export default memo(Signup);