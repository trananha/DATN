import React, {memo} from "react";
import SchedulingComp from "../../components/Admin/SchedulingComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageBranch() {
    return (
        <LayoutAdmin
            content={<SchedulingComp/>}
        />
    )
}
export default memo(ManageBranch);