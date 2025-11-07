import React, {memo} from "react";
import ManageTicketComp from "../../components/Admin/ManageTicketComp";
import MainLayout from "../Layout";
function ManageTicket() {
    return (
        <MainLayout
            content={<ManageTicketComp/>}
        />
    )
}

export default memo(ManageTicket);