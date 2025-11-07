import React, {memo} from "react";
import ManageBranchComp from "../../components/Admin/ManageBranchComp";
import MainLayout from "../Layout";
function ManageBranch() {
    return (
        <MainLayout
            content={<ManageBranchComp/>}
        />
    )
}

export default memo(ManageBranch);