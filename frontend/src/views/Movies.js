import React, {memo} from "react";
import MoviesComp from "../components/MoviesComp";
import MainLayout from "./Layout";
function Movies() {
    return (
        <MainLayout
            active="3"
            isOpenSub={true}
            content={<MoviesComp/>}
        />
    )
}

export default memo(Movies);