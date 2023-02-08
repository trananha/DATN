import React, {memo, useCallback, useState, useContext } from "react";
import { Layout,} from 'antd';

import HeaderComp from "../components/Header";


const { Header, Content} = Layout;



const MainLayout = (props) => {

    return (
        <Layout
            className={"main-page"} 
        >
            <HeaderComp/>
            
            <Content
                style={{
                    marginLeft: "5%",
                    marginRight: "5%"
                }}
            >
                {props.content}

            </Content>
        </Layout>
    );
   
};
export default memo(MainLayout);
