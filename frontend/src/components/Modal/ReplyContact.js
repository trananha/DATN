import React, {memo} from "react";
import { Button, Form, Input, Modal, Checkbox, InputNumber, Select, notification } from 'antd';
function ReplyContact(props) {
    const onFinish = (values) => {
        const submitValues = {
            ...values,

        }
        console.log(submitValues);
    }
    return (
        <Modal
            centered
            className="form reply-contact"
            open={props.isModalVisible}
            onCancel={props.onClose}
            width={600}
            title="Trả lời liên hệ"
            footer={null}
        >
            <div className="contact-content">
                <div className="info">
                    <div>Tên người gửi: <span>Lilly Sophie</span></div>
                    <div>Chủ đề liên hệ: <span>Vấn đề đặt vé</span></div>
                </div>
                <div className="date">Ngày gửi: <span>12/3/2022</span></div>
                <div className="content border">
                    sénlf sdfsldfs dfsfnslfs fslfs flsflsf slfsfl
                </div>
            </div>
           <Form
                labelCol={{span: 4}}
                onFinish={onFinish}
           >
                <Form.Item
                    label="Phản hồi"
                    name="name"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập nội dung phản hồi!'
                        }
                    ]}
                >
                    <Input.TextArea/>
                </Form.Item>
                <Form.Item
                    wrapperCol={{offset: 4}}
                >
                    <Button
                        type="primary"
                        htmlType="submit"
                        
                    >
                        PHẢN HỒI
                    </Button>
                    <Button
                        type="secondary"
                        onClick={props.onClose}
                        className="cancel-btn"
                        
                    >
                        HỦY
                    </Button>
                </Form.Item>

           </Form>
        </Modal>
    )
}

export default memo(ReplyContact);