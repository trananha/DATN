import React, {memo} from "react";
import PaymentComp from "../components/BookTicket/PaymentComp";
import MainLayout from "./Layout";
function Payment() {
    return (
        <MainLayout
            content={<PaymentComp/>}
        />
    )
}

export default memo(Payment);