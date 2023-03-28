import React, {memo, useEffect} from "react";
import { Steps, Button, Result } from "antd";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
function PaymentComp() {
    const navigate = useNavigate();
 
    return (
        <div className="main-content payment">
            <Result
                status="success"
                title="Thanh toán đơn đặt vé thành công!"
                //subTitle="Order number: 2017182818828182881 Cloud server configuration takes 1-5 minutes, please wait."
                extra={[
                <Button 
                    type="primary" 
                    key="console" 
                    onClick={() => navigate(routeConstants.HOME_ROUTE, {replace: false})}>
                    Về trang chủ
                </Button>,
                <Button 
                    type="secondary" 
                    key="console" 
                    onClick={() => navigate(routeConstants.BOOKINGHISTORY, {replace: false})}
                >
                    Xem lịch sử đặt vé
                </Button>
                ]}
            />
       
        </div>)
}
export default memo(PaymentComp)