import React, { memo, useState } from "react";
import { Layout, Menu, Button} from 'antd';
import { useNavigate, Outlet } from "react-router-dom";
import routeConstants from "./../utils/routeConstants"
import { MenuFoldOutlined, 
    VideoCameraOutlined,
    MenuUnfoldOutlined,
    LogoutOutlined,
    BankOutlined,
    ContactsOutlined,
    FormOutlined,
    ReadOutlined,
    ProfileOutlined,
    PlaySquareOutlined,
    HomeOutlined


} from "@ant-design/icons";
import { logout } from "../services/ProfileService";
const { Content, Header, Sider} = Layout;


function LayoutAdmin() {
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const handleLogout = () => {
        logout();
        localStorage.removeItem('token');
        navigate('/', { replace: true });
        
        window.location.reload();
    }


    const menu = [
        {
            key: 'movie',
            label: 'QUẢN LÝ PHIM',
            icon: <VideoCameraOutlined/>
        },
        {
            key: 'branch',
            label: 'QUẢN LÝ CHI NHÁNH',
            icon: <BankOutlined/>
        },
        {
            key: 'contact',
            label: 'QUẢN LÝ LIÊN HỆ',
            icon: <ContactsOutlined/>
        },
        {
            key: 'showtime',
            label: 'QUẢN LÝ SUẤT CHIẾU',
            icon: <PlaySquareOutlined/>
        },
        {
            key: 'news',
            label: 'QUẢN LÝ TIN TỨC',
            icon: <ReadOutlined/>
        },
        {
            key: 'ticket',
            label: 'QUẢN LÝ VÉ',
            icon: <ProfileOutlined/>
        },
        {
            key: 'scheduling',
            label: 'LẬP LỊCH CHIẾU',
            icon: <FormOutlined/>
        },

    ]

    return (
        <Layout
            className="main-page layout-admin"
        >

            <Sider
                trigger={null}
                collapsible
                collapsed={collapsed}
            >
                <img src="/logo.png" alt="logo"/>
                <Menu
                    onClick={value => navigate(value.key, {replace: false})}
                    theme="dark"
                    mode="inline"
                    items={menu}
                    
                />
            </Sider>
            <Layout>
                <Header
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <Button
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            fontSize: '18px',
                        }}
                    />
                    <div className="right">
                        <Button
                            style={{marginRight: 8}}
                            icon={<HomeOutlined/>}
                            onClick={() => navigate(routeConstants.HOME_ROUTE, {replace: false})}
                        />
                        <Button
                            icon={<LogoutOutlined/>}
                            onClick={() => handleLogout()}
                        />

                    </div>
                </Header>
                <Content
                    style={{
                        marginLeft: "2%",
                        marginRight: "2%"
                    }}
                >
                    <Outlet/>

                </Content>

            </Layout>
        </Layout>
    )
}
export default memo(LayoutAdmin)
