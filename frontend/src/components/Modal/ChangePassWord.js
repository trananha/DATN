import React, {memo, useContext, useState } from "react";
import { Modal, Input, notification,Button, Form } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserProvider";

function ChangePassWord(props) {
    const handleChangePassWord = (data) => {
        console.log(data);
        props.onClose()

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
            <img src="/hcmut.png" alt="logo" />
            <h1>ĐĂNG NHẬP</h1>
            
           <Form
                layout="vertical"
                onFinish={handleChangePassWord}
                
           >
                <Form.Item
                    label="Mật khẩu hiện tại"
                    name="old-password"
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
                    label="Mật khẩu mới"
                    name="new-password"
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
                    label="Nhập lại mật khẩu mới"
                    name="repeat-password"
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
                        ĐỔI MẬT KHẨU
                    </Button>
                </Form.Item>

           </Form>
        </Modal>
    )
}

export default memo(ChangePassWord);