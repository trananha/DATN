import React, {memo, useCallback, useContext, useState, useEffect} from "react";
import { Button, notification , Descriptions, Row, Col} from "antd";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { UserContext } from "../UserProvider";
import routeConstants from "../../utils/routeConstants";
import Paypal from "./Paypal";
import { acceptTicket, getDetailTicket, cancelTicket } from "../../services/TicketService";
function PaymentComp() {
    const [ticket, setTicket] = useState({});
    const {user} = useContext(UserContext);
    const data = useLocation().search;
    const uid = new URLSearchParams(data).get("uid");
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    const handleCanCelPayment = () => {
        cancelTicket({uid}, user.token)
            .then(result => {
                if (result.isSuccess) navigate(routeConstants.HOME_ROUTE, {replace: true})
            })
    }

    const handleAcceptTicket = useCallback(() => {
        acceptTicket({uid}, user.token)
            .then(result => {
                if (result.isSuccess) {
                    navigate(routeConstants.SUCCESS_ROUTE, {replace: true})
                } else {
                    notification.error({message: 'Thanh toán thất bại'})
                }
            })
    }, [navigate, uid, user.token])

    useEffect(() => {
        if (uid) {
            getDetailTicket({uid}, user.token)
                .then(result =>{
                    if (result.isSuccess) {
                        setTotal(result.data.seats.filter(item => item.seat.chair.chair_type === 'VIP').length * 4 + result.data.seats.filter(item => item.seat.chair.chair_type !== 'VIP').length * 3)
                        setTicket(result.data)
                    }
                })
        }
    }, [uid, user.token])
    return (
        <Row 
            style={{marginLeft: 'auto', marginRight: 'auto'}}
            gutter={12} 
            className="main-content payment"
        >
            <Col md={8} sm={24} className="handle-payment border">
                <h1>Thanh toán đơn hàng</h1>
                <div className="action">
                    <Button 
                        type="primary"
                        onClick={() => notification.success({message: 'Đặt vé thành công'})}
                    >
                        Thanh toán trực tiếp
                    </Button>
                    <Paypal
                        handleAcceptTicket={handleAcceptTicket}
                        total={total}
                    />
                </div>
                <Button
                    type="secondary"
                    className="cancel"
                    onClick={handleCanCelPayment}
                    
                >Huỷ đặt vé
                </Button>

            </Col>
            <Col md={16} sm={24} className="bill">
                <Descriptions
                    title="Thông tin đặt vé"
                    bordered
                >
                    <Descriptions.Item label="Ngày đặt vé" span={2}>{ticket?.created_at  || ""}</Descriptions.Item>
                    <Descriptions.Item label="Phim" span={2}>{ticket?.showtime?.movie?.name || ""}</Descriptions.Item>
                    <Descriptions.Item label="Phòng chiếu" span={2}>{ticket?.showtime?.room?.name || ""}</Descriptions.Item>
                    <Descriptions.Item label="Chi nhánh" span={2}>{ticket?.showtime?.room?.branch?.name || ""}</Descriptions.Item>
                    <Descriptions.Item label="Giờ chiếu" span={2}>{ticket?.showtime?.show_time}</Descriptions.Item>
                    
                    <Descriptions.Item label="Ghế" span={2}>
                        {ticket?.seats?.map(item => item.seat.chair.name).join(', ')}
                    </Descriptions.Item>
                    <Descriptions.Item label="Thành tiền" span={2}>{total} USD</Descriptions.Item>
                </Descriptions>
            </Col>
        </Row>)
}
export default memo(PaymentComp)