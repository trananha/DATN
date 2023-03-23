import React, {memo} from "react";
import NewsComp from "../components/NewsComp";
import Layout from "./Layout";
function News() {
    return (
        <Layout
            content={<NewsComp/>}
        />
    )
}

export default memo(News);