import React, {memo} from "react";
import HomeComp from "../components/HomeComp";
import Layout from "./Layout";
function Home() {
    return (
        <Layout
            active="0"
            content={<HomeComp/>}
        />
    )
}

export default memo(Home);