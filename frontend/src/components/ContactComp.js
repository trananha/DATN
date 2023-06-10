import React, {memo} from "react";
import { 
    TwitterSquareFilled,
    FacebookFilled,
    InstagramFilled,
    MailFilled
} from '@ant-design/icons'
import { Button, Form, Input, Row, Col, notification } from 'antd';
import { send_contact } from "../services/ContactService";

function ContactComp() {
    const socials = [
        {
            name: 'Twitter',
            key: '1',
            icon: <TwitterSquareFilled/>,
        },
        {
            name: 'Instagram',
            key: '2',
            icon: <InstagramFilled/>,
        },
        {
            name: 'Facebook',
            key: '3',
            icon: <FacebookFilled/>,
        },
        {
            name: 'Gmail',
            key: '4',
            icon: <MailFilled/>,
        },
    ]

    const handleSendContact = (data) => {
        
        if (!data.email.toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        ) ) {
            notification.error({
                message: 'Sai định dạng email'
            })
        } else {
            send_contact(data)
                .then(result => {
                    if (result.isSuccess) notification.success({message: "Gửi liên hệ thành công"})
                });
        }
    }

    return (
        <div className="main-content ">
            <div className="name-title">Liên hệ</div>
            <Row className="contact-wrapper box-shadow">
                <Col md={18} sm={15} xs={24}>
                    <Form
                        name="basic"
                        labelCol={{span: 6}}
                        className="form-contact form"
                        onFinish={handleSendContact}
                        autoComplete="off"
                    >
                        <Form.Item
                            label="Họ và tên"
                            name="name"
                            rules={[
                                {
                                    required: true,
                                    message: 'Bạn chưa nhập tên!'
                                }
                            ]}
                        >
                            <Input
                                placeholder="Nhập họ tên"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                {
                                    required: true,
                                    message: 'Bạn chưa nhập email!'
                                }
                            ]}
                        >
                            <Input
                                placeholder="Nhập email"
                            />
                        </Form.Item>

                        <Form.Item
                            label="Chủ đề"
                            name="topic"
                            rules={[
                                {
                                    required: true,
                                    message: 'Bạn chưa nhập chủ đề!'
                                }
                            ]}
                        >
                            <Input
                                placeholder="Nhập chủ đề"
                            />
                        </Form.Item>
                
                
                        
                        <Form.Item
                            label="Nội dung"
                            name="content"
                            rules={[
                                {
                                    required: true,
                                    message: 'Bạn chưa nhập nội dung liên hệ!'
                                }
                            ]}
                        >
                            <Input.TextArea
                                placeholder="Nhập nội dung"
                            />
                        </Form.Item>
                        <Form.Item
                            wrapperCol={{offset: 6, span: 16}}
                        >
                            <Button
                                type="primary"
                                htmlType="submit"
                            >Gửi liên hệ</Button>
                        </Form.Item>
                    </Form>
                </Col>

                
                <Col md={6} sm={9} xs={24} className="social">
                    <img src="logo.png" alt="logo"/>
                    <h1>BKU CINEMA</h1>
                    <h4>Liên hệ với chúng tôi qua:</h4>
                    <div className="socials">
                        {
                            socials.map((item, index) => (
                                <div key={index} className="social-item">
                                    {item.icon}
                                    <span>{item.name}</span>
                                </div>
                            ))
                        }
                    </div>
                </Col>
            </Row>
            
        </div>
    )
}

export default memo(ContactComp);