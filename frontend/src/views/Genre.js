import React, {memo} from "react";
import GenreComp from "../components/Movie/GenreComp";
import Layout from "./Layout";
function Genre() {
    return (
        <Layout
            content={<GenreComp/>}
        />
    )
}

export default memo(Genre);