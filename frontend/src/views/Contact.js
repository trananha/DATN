import React, {memo} from "react";
import ContactComp from "../components/ContactComp";
import MainLayout from "./Layout";
function Contact() {
    return (
        <MainLayout
            active="9"
            content={<ContactComp/>}
        />
    )
}

export default memo(Contact);