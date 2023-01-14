import React, {memo} from "react";
import AllMovies from "../components/Movie/AllMovies";
import MainLayout from "./Layout";
function Movies() {
    return (
        <MainLayout
            active="3"
            content={<AllMovies/>}
        />
    )
}

export default memo(Movies);