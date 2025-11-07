import React, {memo} from "react";
import HistoryComp from "../components/HistoryComp";
import Layout from "./Layout";
function History() {
    return (
        <Layout
            content={<HistoryComp/>}
            active="0"
        />
    )
}

export default memo(History);