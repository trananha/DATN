import React, {memo} from "react";
import ManageShowtimeComp from "../../components/Admin/ManageShowtimeComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageShowtime() {
    return (
        <LayoutAdmin
            content={<ManageShowtimeComp/>}
        />
    )
}

export default memo(ManageShowtime);