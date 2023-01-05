import React, {memo} from "react";
import routeConstants from "../../utils/routeConstants";
import {NavLink} from "react-router-dom";
import { Menu } from "antd";
import {VideoCameraOutlined, BankOutlined, ContactsOutlined, UserOutlined } from "@ant-design/icons";
const menu = [
    {
        label: (
            <NavLink to={routeConstants.ADMIN_MOVIE_ROUTE}>Phim</NavLink>
        ),
        icon: <VideoCameraOutlined/>,
        key: '1',
    },
    {
        label: <NavLink to={routeConstants.ADMIN_BRANCH_ROUTE}>Rạp chiếu</NavLink>,
        icon: <BankOutlined/>,
        key: '2'
    },
    {
        label: <NavLink to={routeConstants.ADMIN_CONTACT_ROUTE}>Liên hệ</NavLink>,
        icon: <ContactsOutlined/>,
        key: '3'
    },
    {
        label: <NavLink to={routeConstants.ADMIN_BRANCH_ROUTE}>Tài khoản</NavLink>,
        icon: <UserOutlined/>,
        key: '4'
    },
]


function NavbarAdmin(props) {
    return (
        <Menu
            className="navbar"
            mode="inline"
            theme="dark"
            defaultSelectedKeys={['1']}
            items={menu}
            selectedKeys={[props.active]}
        />
    )
}

export default memo(NavbarAdmin);