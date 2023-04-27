import React, {memo} from "react";
import ManageContactComp from "../../components/Admin/ManageContactComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageContact() {
    return (
        <LayoutAdmin
            content={<ManageContactComp/>}
        />
    )
}

export default memo(ManageContact);