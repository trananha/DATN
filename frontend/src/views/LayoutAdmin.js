import React, { memo, useState } from "react";
import { Layout, Menu, Button} from 'antd';
import { useNavigate } from "react-router-dom";
import { MenuFoldOutlined, 
    VideoCameraOutlined,
    MenuUnfoldOutlined,
    LogoutOutlined
} from "@ant-design/icons";
import { logout } from "../services/ProfileService";
const { Content, Header, Sider} = Layout;


function LayoutAdmin(props) {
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
            key: 'admin-movie',
            label: 'QUẢN LÝ PHIM',
            icon: <VideoCameraOutlined/>
        },
        {
            key: 'admin-branch',
            label: 'QUẢN LÝ CHI NHÁNH',
            icon: <VideoCameraOutlined/>
        },
        {
            key: 'admin-contact',
            label: 'QUẢN LÝ LIÊN HỆ',
            icon: <VideoCameraOutlined/>
        },
        {
            key: 'admin-showtime',
            label: 'QUẢN LÝ SUẤT CHIẾU',
            icon: <VideoCameraOutlined/>
        },
        {
            key: 'admin-news',
            label: 'QUẢN LÝ TIN TỨC',
            icon: <VideoCameraOutlined/>
        },
        {
            key: 'admin-ticket',
            label: 'QUẢN LÝ VÉ',
            icon: <VideoCameraOutlined/>
        },
        {
            key: 'admin-scheduling',
            label: 'LẬP LỊCH CHIẾU',
            icon: <VideoCameraOutlined/>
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
                <img src="./logo.png" alt="logo"/>
                <Menu
                    onClick={value => navigate("/" + value.key, {replace: false})}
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
                    <Button
                        icon={<LogoutOutlined/>}
                        onClick={() => handleLogout()}
                    />
                </Header>
                <Content
                    style={{
                        marginLeft: "5%",
                        marginRight: "5%"
                    }}
                >
                    {props.content}

                </Content>

            </Layout>
        </Layout>
    )
}
export default memo(LayoutAdmin)
