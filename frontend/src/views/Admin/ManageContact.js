import React, {memo} from "react";
import ManageContactComp from "../../components/Admin/ManageContactComp";
import MainLayout from "../Layout";
function ManageContact() {
    return (
        <MainLayout
            content={<ManageContactComp/>}
        />
    )
}

export default memo(ManageContact);