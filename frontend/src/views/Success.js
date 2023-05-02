import React, {memo} from "react";
import SuccessComp from "../components/BookTicket/SuccessComp";
import MainLayout from "./Layout";
function Success() {
    return (
        <MainLayout
            content={<SuccessComp/>}
        />
    )
}

export default memo(Success);