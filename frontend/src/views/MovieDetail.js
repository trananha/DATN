import React, {memo} from "react";
import MovieDetailComp from "../components/MovieDetailComp";
import Layout from "./Layout";
function MovieDetail() {
    return (
        <Layout
            content={<MovieDetailComp/>}
        />
    )
}

export default memo(MovieDetail);