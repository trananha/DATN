import React, {memo} from "react";
import ProfileComp from "../components/ProfileComp";
import Layout from "./Layout";
function Profile() {
    return (
        <Layout
            active="10"
            content={<ProfileComp/>}
        />
    )
}

export default memo(Profile);