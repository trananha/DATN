import React, {memo} from "react";
import ManageNewsComp from "../../components/Admin/ManageNewsComp";
import MainLayout from "../Layout";
function ManageNews() {
    return (
        <MainLayout
            content={<ManageNewsComp/>}
        />
    )
}

export default memo(ManageNews);