import React, {memo} from "react";
import { 
    TwitterSquareFilled,
    FacebookFilled,
    InstagramFilled,
    MailFilled


} from '@ant-design/icons'
import { Button, Form, Input } from 'antd'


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



    return (
        <div className="main-content ">
            <div className="name-title">Liên hệ</div>
            <div className="contact-wrapper box-shadow">

                <Form
                    name="basic"
                    labelCol={{span: 4}}
                    className="form-contact form"
                >
                    <Form.Item
                        label="Họ và tên"
                        name="fullname"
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
                        name="title"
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
                        wrapperCol={{offset: 4, span: 16}}
                    >
                        <Button
                            type="primary"
                            htmlType="submit"
                        >Gửi liên hệ</Button>
                    </Form.Item>
                </Form>
                <div className="social">
                    <img src="hcmut.png" alt="logo"/>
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
                </div>
            </div>
            
        </div>
    )
}

export default memo(ContactComp);