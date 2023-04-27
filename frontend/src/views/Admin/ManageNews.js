import React, {memo} from "react";
import ManageNewsComp from "../../components/Admin/ManageNewsComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageNews() {
    return (
        <LayoutAdmin
            content={<ManageNewsComp/>}
        />
    )
}

export default memo(ManageNews);