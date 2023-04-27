import React, {memo} from "react";
import ManageBranchComp from "../../components/Admin/ManageBranchComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageBranch() {
    return (
        <LayoutAdmin
            content={<ManageBranchComp/>}
        />
    )
}

export default memo(ManageBranch);