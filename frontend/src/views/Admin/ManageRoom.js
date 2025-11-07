import React, {memo} from "react";
import ManageRoomComp from "../../components/Admin/ManageRoomComp";
import MainLayout from "../Layout";
function ManageRoom() {
    return (
        <MainLayout
            content={<ManageRoomComp/>}
        />
    )
}

export default memo(ManageRoom);