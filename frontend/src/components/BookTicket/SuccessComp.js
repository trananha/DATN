import React, {memo} from "react";
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
function SuccessComp() {
    const navigate = useNavigate();
 
    return (
        <div className="main-content payment">
            <Result
                status="success"
                title="Thanh toán đơn đặt vé thành công!"
                //subTitle="Order number: 2017182818828182881 Cloud server configuration takes 1-5 minutes, please wait."
                extra={[
                <Button 
                    key="home"
                    type="primary" 
                    onClick={() => navigate(routeConstants.HOME_ROUTE, {replace: false})}>
                    Về trang chủ
                </Button>,
                <Button 
                    key="history"
                    type="secondary" 
                    onClick={() => navigate(routeConstants.BOOKINGHISTORY, {replace: false})}
                >
                    Xem lịch sử đặt vé
                </Button>
                ]}
            />
       
        </div>)
}
export default memo(SuccessComp)
