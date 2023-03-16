import React, {memo} from "react";
import ManageShowtimeComp from "../../components/Admin/ManageShowtimeComp";
import MainLayout from "../Layout";
function ManageShowtime() {
    return (
        <MainLayout
            content={<ManageShowtimeComp/>}
        />
    )
}

export default memo(ManageShowtime);