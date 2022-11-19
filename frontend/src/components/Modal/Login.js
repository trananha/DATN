import React, {memo } from "react";
import { Modal, Input } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

function Login(props) {
    return (
        <Modal
            centered
            className="login-modal"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={400}
            okText="ĐĂNG NHẬP"
            cancelText="HỦY"
        >
            <img src="/hcmut.png" alt="logo" />
            <h1>ĐĂNG NHẬP</h1>

            <Input
                prefix={<UserOutlined/>}
                placeholder="Nhập email của bạn"
                className="input-account"
            />
            <Input.Password
                prefix={<LockOutlined/>}
                placeholder="Nhập mật khẩu của bạn"
                className="input-account"
            />
            <span>Quên mật khẩu?</span>
            <span>Chưa có tài khoản? Tạo tài khoản mới</span>

        </Modal>
    )
}

export default memo(Login);