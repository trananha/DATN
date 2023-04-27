import React, {memo} from "react";
import ManageRoomComp from "../../components/Admin/ManageRoomComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageRoom() {
    return (
        <LayoutAdmin
            content={<ManageRoomComp/>}
        />
    )
}

export default memo(ManageRoom);