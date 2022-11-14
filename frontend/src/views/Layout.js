import React, {memo} from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar"
function Layout(props) {
    console.log(props)
    return (
        <div className="main-layout">
            <div className="header-layout">
                <Header/>
            </div>
            
            <div className="main-content">
                <Navbar
                    active={props.active}
                />
                {props.content}
            </div>
            
        </div>
    )
}

export default memo(Layout);