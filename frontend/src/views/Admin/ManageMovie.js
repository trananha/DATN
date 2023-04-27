import React, {memo} from "react";
import ManageMovieComp from "../../components/Admin/ManageMovieComp";
import LayoutAdmin from "../LayoutAdmin";
function ManageMovie() {
    return (
        <LayoutAdmin
            active="1"
            content={<ManageMovieComp/>}
        />
    )
}

export default memo(ManageMovie);