import React, {memo} from "react";
import routeConstants from "../utils/routeConstants"
import {NavLink} from "react-router-dom";
import { HomeOutlined, CalendarOutlined, VideoCameraOutlined, BankOutlined, MoneyCollectOutlined, ContactsOutlined,
UserOutlined } from "@ant-design/icons";
const menuLogin = [
    {
        name: 'Trang chủ',
        link: routeConstants.HOME_ROUTE,
        icon: <HomeOutlined/>
    },
    {
        name: 'Lịch chiếu hôm nay',
        link: routeConstants.TODAY_ROUTE,
        icon: <CalendarOutlined/>
    },
    {
        name: 'Phim',
        link: routeConstants.MOVIE_ROUTE,
        icon: <VideoCameraOutlined/>
    },
    {
        name: 'Rạp chiếu',
        link: routeConstants.BRANCH_ROUTE,
        icon: <BankOutlined/>,
    },
    {
        name: 'Ưu đãi',
        link: routeConstants.PROMOTION_ROUTE,
        icon: <MoneyCollectOutlined/>,
    },
    {
        name: 'Liên hệ',
        link: routeConstants.CONTACT_ROUTE,
        icon: <ContactsOutlined/>
    },
    {
        name: 'Tài khoản',
        link: routeConstants.ACCOUNT_ROUTE,
        icon: <UserOutlined/>
    }

]


function Navbar(...props) {
    return (
        <div className=" box-shadow navbar">
            {
                menuLogin.map((item, index) => {
                    return (
                    <NavLink
                        to={item.link}
                        key={index}
                        className={`nav-item ${props.active === index? 'active': ''}`}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </NavLink>
                    )
                })

              
            }
        </div>
    )
}

export default memo(Navbar);