import React, {memo} from "react";
import ManageTicketComp from "../../components/Admin/ManageTicketComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageTicket() {
    return (
        <LayoutAdmin
            content={<ManageTicketComp/>}
        />
    )
}

export default memo(ManageTicket);