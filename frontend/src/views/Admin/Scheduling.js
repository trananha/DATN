import React, {memo} from "react";
import SchedulingComp from "../../components/Admin/SchedulingComp";
import MainLayout from "../Layout";
function ManageBranch() {
    return (
        <MainLayout
            content={<SchedulingComp/>}
        />
    )
}

export default memo(ManageBranch);