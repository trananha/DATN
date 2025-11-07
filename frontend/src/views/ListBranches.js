import React, {memo} from "react";
import ListBranchesComp from "../components/ListBranchesComp";
import Layout from "./Layout";
function MovieDetail() {
    return (
        <Layout
            active="7"
            content={<ListBranchesComp/>}
        />
    )
}

export default memo(MovieDetail);