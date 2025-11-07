import React, {memo} from "react";
import ManageMovieComp from "../../components/Admin/ManageMovieComp";
import MainLayout from "../Layout";
function ManageMovie() {
    return (
        <MainLayout
            active="1"
            content={<ManageMovieComp/>}
        />
    )
}

export default memo(ManageMovie);