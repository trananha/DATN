import React, {memo} from "react";
import ProfileComp from "../components/ProfileComp";
import Layout from "./Layout";
function Profile() {
    return (
        <Layout
            content={<ProfileComp/>}
        />
    )
}

export default memo(Profile);