import React, {memo, useContext} from "react";
import { Button, Form, Input, Modal, notification } from 'antd';
import { reply_contact } from "../../services/ContactService";
import { UserContext } from "../UserProvider";

function ReplyContact({isModalVisible, onClose, data, getAllContacts}) {
    const {user } = useContext(UserContext);
    const token = user.token
    console.log(data)
    const handleSendContact = (reply) => {
        const submitValues = {
            ...reply,
            ...data,
        }
        reply_contact(submitValues, token)
            .then(result => {
                if (result.isSuccess) {
                    notification.success({message: "Phản hồi liên hệ thành công"})
                    getAllContacts();
                }
            });
    }
    return (
        <Modal
            centered
            className="form reply-contact"
            open={isModalVisible}
            onCancel={onClose}
            width={600}
            title="Trả lời liên hệ"
            footer={null}
        >
            <div className="contact-content">
                <div className="info">
                    <div>Tên người gửi: <span>{data.name || ""} </span></div>
                    <div>Chủ đề liên hệ: <span>{data.topic || ""}</span></div>
                </div>
                <div className="date">Ngày gửi: <span>{(data.time && data.time.slice(0, 10)) || ""}</span></div>
                <div className="content border">
                    {data.content || ""}
                </div>
            </div>
           <Form
                labelCol={{span: 4}}
                onFinish={handleSendContact}
           >
                <Form.Item
                    label="Phản hồi"
                    name="reply"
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

export default memo(ReplyContact);