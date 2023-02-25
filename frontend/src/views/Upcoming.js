import React, {memo} from "react";
import AllMovies from "../components/Movie/AllMovies";
import MainLayout from "./Layout";
function UpComing() {
    return (
        <MainLayout
            content={<AllMovies type="upcoming"/>}
        />
    )
}

export default memo(UpComing);