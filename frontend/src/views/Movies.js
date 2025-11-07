import React, {memo} from "react";
import AllMovies from "../components/Movie/AllMovies";
import MainLayout from "./Layout";
function Movies() {
    return (
        <MainLayout
            active="3"
            content={<AllMovies type="publish"/>}
        />
    )
}

export default memo(Movies);