import React, {memo, useState, useContext, useEffect} from "react";
import { Radio, Input, Button, Row, Col, Form, notification} from "antd";
import Bill from "./Bill";
import routeConstants from "../../utils/routeConstants";
import { UserContext } from "../UserProvider";
import { useNavigate } from "react-router-dom";
import { getSeats } from "../../services/SeatService";
import { createOrder, createTicket } from "../../services/TicketService";
function Step3({data, seatChecked}) {
    const [appTransId, setAppTransId] = useState();
    const navigate = useNavigate();
    const [seats, setSeats] = useState([]);
    const {user} = useContext(UserContext);
    const showtime = data.showtime;
    const total = seatChecked.length* 70000;

    const handleCanCelSeat = () => {
        navigate(routeConstants.MOVIEDETAIL_ROUTE + "?id=" + data.id, {replace: false})
    }


    const handlePayment = (value) => {
        const submit = {
            seat_uid: seatChecked && seatChecked.join(','),
            ...value,
            total,
            code: 'zalopayapp',
        }
        if (value.payment === "zalopay") {
            createOrder(submit, user.token)
                .then(result => {
                    console.log(result)
                    if (result.isSuccess) {
                        setAppTransId(result.data.app_trans_id)
                        window.location.replace(result.data.order_url)
                    }
                    else {
                        notification.error({message: 'Ghế đã được đặt, vui lòng chọn ghế lại'})
                    }
                })
        } else {
            const dataSubmit = {
                showtime_uid: showtime.uid,
                seat_uid: seatChecked && seatChecked.join(',')
            }
            createTicket(dataSubmit, user.token)
                .then(result => {
                    console.log(result)
                    if (result.isSuccess) {
                        notification.success({message: 'Đặt vé thành công!'});
                        navigate(routeConstants.MOVIEDETAIL_ROUTE + "?id=" + data.id, {replace: false})
                    }
                        
                    else notification.error({message: 'Ghế đã được đặt, vui lòng chọn lại'})
                })
        }
    }

    useEffect(() => {
        
        const data = {
            showtime_uid: showtime.uid,
            seats_uid: seatChecked && seatChecked.join(',')
        }
        getSeats(data)
            .then(result => {
                if (result.isSuccess) {
                    setSeats(result.data)
                }
            })
    }, [])


    return (
            <Row gutter={12} className="step-3">
                <Col md={12} sm={24} className="info">
                    <Form
                        name="basic"
                        labelCol={{span: 6}}
                        className="form-contact form"
                        onFinish={handlePayment}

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
                            name="phone_number"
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
                                <Radio value="cash">
                                    Thanh toán trực tiếp
                                </Radio>
                            </Radio.Group>
                        </Form.Item>
                        <Form.Item
                            wrapperCol={{offset: 6, span: 16}}
                        >
                            <Button
                                type="primary"
                                htmlType="submit"
                            >
                                Thanh toán
                            </Button>
                            <Button
                                type="secondary"
                                style={{marginLeft: 8}}
                                onClick={handleCanCelSeat}
                            >
                                Hủy thanh toán
                            </Button>
                        </Form.Item>



                    </Form>
                   
                </Col>
                <Col md={12} sm={24} className="info-showtime">
                    <Bill
                        showtime={showtime}
                        seats={seats}
                    />
                </Col>
            </Row>
        
    )
}

export default memo(Step3);