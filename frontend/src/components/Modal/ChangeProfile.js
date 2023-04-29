import React, {memo} from "react";
import { Modal, notification, Form, Input, Button, DatePicker} from 'antd';
import { editProfile } from "../../services/ProfileService";

function ChangeProfile({onClose, isModalVisible, profile, handleGetProfile}) {
    const onFinish = (values) => {
        editProfile(values)
            .then(result => {
                if (result.isSuccess) {
                    notification.success({message: 'Cập nhật thông tin thành công'})
                    handleGetProfile();
                }
            })

        // notification.success({
        //     message: 'Bạn đã chỉnh sửa thông tin thành công!',
        //   });
    }
    console.log(profile)
    return (
    
        <Modal
            centered
            className="form"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title="Chỉnh sửa thông tin"
            footer={null}
        >
            
            <Form
                labelCol={{span: 6}}
                className="form-change-profile"
                onFinish={onFinish}
                initialValues={profile}

            >
                <Form.Item
                    label="Tên thành viên"
                    name="full_name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tên thành viên!'
                        }
                    ]}
                >
                    <Input
                        placeholder="Nhập tên"
                    />
                </Form.Item>

              
                <Form.Item
                    label="Nickname"
                    name="nick_name"
                  
                >
                    <Input
                        placeholder="Nhập nickname"
                    />
                </Form.Item>

                <Form.Item
                    label="Số điện thoại"
                    name="phone"
                >
                    <Input
                        placeholder="Nhập số điện thoại"
                    />
                </Form.Item>

           
              

                <Form.Item
                    label="Địa chỉ"
                    name="address"
                >
                    <Input/>
                </Form.Item>

                <Form.Item
                    wrapperCol={{offset: 6}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        CHỈNH SỬA
                    </Button>
                    <Button
                        type="secondary"
                        onClick={onClose}
                        className="cancel-btn"
                        
                    >
                        HỦY
                    </Button>
                </Form.Item>

            </Form>
        </Modal>
    )
}

export default memo(ChangeProfile);