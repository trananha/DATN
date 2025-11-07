import React, {memo } from "react";
import { Modal, Input, notification ,Button, Form } from 'antd';
import { LockOutlined } from '@ant-design/icons';

function ChangePassWord(props) {
    const handleChangePassWord = (data) => {
        console.log(data);

        if (data.new_password !== data.repeat_password) {
            notification.error({
                message: 'Mật khẩu lặp lại phải trùng khớp với mật khẩu mới'
            })
        } else if (data.new_password.length < 6) {
            notification.error({
                message: 'Mật khẩu cần ít nhất 6 kí tự hoặc chữ số'
            })
        } else {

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
            <h1>ĐỔI MẬT KHẨU</h1>
            
           <Form
                layout="vertical"
                onFinish={handleChangePassWord}
                
           >
                <Form.Item
                    label="Mật khẩu hiện tại"
                    name="old_password"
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
                        placeholder="Nhập mật khẩu hiện tại"
                    />
                </Form.Item>
                <Form.Item
                    label="Mật khẩu mới"
                    name="new_password"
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
                        placeholder="Nhập mật khẩu mới"
                    />
                </Form.Item>
                <Form.Item
                    label="Nhập lại mật khẩu mới"
                    name="repeat_password"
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
                        placeholder="Nhập lại mật khẩu mới"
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