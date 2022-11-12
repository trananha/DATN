import React, {memo} from "react";
import HomeComponent from "../components/HomeComponent";
import Layout from "./Layout";
function Home() {
    return (
        <Layout
            active="0"
            content={<HomeComponent/>}
        />
    )
}

export default memo(Home);