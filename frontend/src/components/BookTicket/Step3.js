import React, {memo, useState} from "react";
import { Radio, Input, Button, Row, Col, Form} from "antd";
function Step3({data}) {
    console.log(data)
    const showtime = data.showtime
   
    return (
        <div className="step-3">
            <Row gutter={12}>
                <Col md={12} sm={24} className="info">
                    <Form
                        name="basic"
                        labelCol={{span: 6}}
                        className="form-contact form"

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
                            label="Số điện thoại"
                            name="phone"
                            rules={[
                                {
                                    required: true,
                                    message: 'Bạn chưa nhập số điện thoại'
                                }
                            ]}
                        >
                            <Input
                                placeholder="Nhập số điện thoại"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Hình thức"
                            name="payment"
                            rules={[
                                {
                                    required: true,
                                    message: 'Bạn chưa chọn hình thức thanh toán'
                                }
                            ]}
                        >   
                            <Radio.Group>
                                <Radio value="zalopay">
                                    <img src="/Zalopay-ngang.png" alt="zalopay"/>
                                </Radio>
                            </Radio.Group>
                        </Form.Item>
                        <Form.Item
                            wrapperCol={{offset: 6, span: 16}}
                        >
                            <Button
                                type="primary"
                                htmlType="submit"
                            >Thanh toán</Button>
                        </Form.Item>



                    </Form>
                </Col>
                <Col md={12} sm={24}>
                    {/* <div className="bill border">
                        <div className="header">
                            <div className="name">{showtime.movie.name || ""}</div>
                        </div>
                        <div className="content">
                            <div className="content-item">
                                <span>Chi nhánh</span>
                                <h4>{showtime.branch || ""}</h4>
                            </div>
                            <div className="content-item">
                                <span>Phòng chiếu</span>
                                <h4>{showtime.room.name || ""}</h4>
                            </div>
                            <div className="content-item">
                                <span>Suất chiếu</span>
                                <h4>{showtime.show_time || ""} - {showtime.date}</h4>
                            </div>
                            <div className="list-seats">
                                <div className="seats">
                                    {seats.filter(item => seatChecked.includes(item.uid))
                                        .map((item, index) => 
                                            <div className="content-item seat" key={index}>
                                                <span>{item.chair.name} - {item.chair.chair_type}</span>
                                                <h4>60 000đ</h4>
                                            </div>)    
                                    }

                                </div>

                            </div>
                            <div className="content-item total">
                                <span>Tổng</span>
                                <h4>160 000đ</h4>
                            </div>
                        </div>

                    </div> */}
                </Col>
            </Row>
        </div>
    )
}

export default memo(Step3);