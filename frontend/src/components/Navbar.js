import React, {memo, useState} from "react";
import routeConstants from "../utils/routeConstants"
import {NavLink} from "react-router-dom";
import { Menu } from "antd";
import { HomeOutlined, CalendarOutlined, VideoCameraOutlined, BankOutlined, MoneyCollectOutlined, ContactsOutlined,
UserOutlined } from "@ant-design/icons";
const menu = [
    {
        label: (
            <NavLink to={routeConstants.HOME_ROUTE}>Trang chủ</NavLink>
        ),
        icon: <HomeOutlined/>,
        key: '1',
    },
    {
        label: <NavLink to={routeConstants.TODAY_ROUTE}>Lịch chiếu hôm nay</NavLink>,
        icon: <CalendarOutlined/>,
        key: '2'
    },
    {
        label: 'Phim',
        icon: <VideoCameraOutlined/>,
        key: '3',
        children: [
            {
                label: <NavLink to={routeConstants.MOVIE_ROUTE}>Phim đang chiếu</NavLink>,
                icon: <VideoCameraOutlined/>,
                key: '4'
            },
            {
                label: 'Phim sắp chiếu',
                icon: <VideoCameraOutlined/>,
                key: '5',
            },
            {
                label: 'Đề xuất cho bạn',
                icon: <VideoCameraOutlined/>,
                key: '6',
            }
        ]
    },
    {
        label: <NavLink to={routeConstants.BRANCH_ROUTE}>Rạp chiếu</NavLink>,
        icon: <BankOutlined/>,
        key: '7',
    },
    {
        label: <NavLink to={routeConstants.PROMOTION_ROUTE}>Ưu đãi</NavLink>,
        icon: <MoneyCollectOutlined/>,
        key: '8',
    },
    {
        label: <NavLink to={routeConstants.CONTACT_ROUTE}>Liên hệ</NavLink>,
        icon: <ContactsOutlined/>,
        key: '9',
    },
    {
        label: <NavLink to={routeConstants.ACCOUNT_ROUTE}>Tài khoản</NavLink>,
        icon: <UserOutlined/>,
        key: '10',
    },


]


function Navbar(props) {
    return (
        <Menu
            className="navbar"
            mode="inline"
            theme="dark"
            defaultSelectedKeys={['1']}
            items={menu}
            selectedKeys={[props.active]}
            defaultOpenKeys={props.isOpenSub? ['3'] : []}
        />
    )
}

export default memo(Navbar);