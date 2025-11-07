import React, {memo} from "react";
import MovieDetailComp from "../components/MovieDetailComp";
import Layout from "./Layout";
function MovieDetail() {
    return (
        <Layout
            content={<MovieDetailComp/>}
            active="0"
        />
    )
}

export default memo(MovieDetail);