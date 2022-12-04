import React, {memo} from "react";
import HomeComp from "../components/HomeComp";
import MainLayout from "./Layout";
function Home() {
    return (
        <MainLayout
            active="0"
            content={<HomeComp/>}
        />
    )
}

export default memo(Home);