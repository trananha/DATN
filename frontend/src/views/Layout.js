import React, { memo} from 'react';
import { Layout } from 'antd';
import Navbar from '../components/Navbar';
import NavbarAdmin from '../components/Admin/Navbar';
import Header from '../components/Header'
const { Sider } = Layout;




const MainLayout = (props) => {


    return (
        <Layout
            className={"main-page"} 
            hasSider>
            
            <Sider
                style={{
                    overflow: 'auto',
                    height: '100vh',
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    bottom: 0,
                }}
                >
                <div className="logo">
                    <img src="/hcmut.png" alt="logo"/>
                </div>
                <Navbar active={props.active} isOpenSub={props.isOpenSub}/>
                {/* <NavbarAdmin active={props.active}/> */}
            </Sider>
            
            <Layout
                style={{
                    marginLeft: 200,
                }}
            >
                <Header/>
                {props.content}

            </Layout>
        </Layout>
    );
   
};
export default memo(MainLayout);