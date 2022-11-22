import React, {memo} from "react";
import MovieDetailComponent from "../components/MovieDetailComponent";
import Layout from "./Layout";
function Home() {
    return (
        <Layout
            active="0"
            content={<MovieDetailComponent/>}
        />
    )
}

export default memo(Home);