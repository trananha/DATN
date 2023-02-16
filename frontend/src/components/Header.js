import React, {memo, useContext } from "react";
import { Input, Dropdown, Layout, Menu} from 'antd';
import Guest from "./Guest";
import routeConstants from '../utils/routeConstants';
import {NavLink} from "react-router-dom";
import { UserOutlined, EditOutlined, HistoryOutlined, LogoutOutlined, BellOutlined } from '@ant-design/icons';
import { UserContext } from "./UserProvider";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/ProfileService";
const { Search } = Input;
const {Header} = Layout
function HeaderComp() {
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        localStorage.removeItem('token');
        navigate('/', { replace: true });
        window.location.reload();

    }

    const onClick = ({key}) => {
        if (key === 'account-info') {
            navigate('/account', { replace: true })
        } else if (key === 'wishlist') {
            navigate('/wishlist', { replace: true })
        } else if (key === 'logout') {
            handleLogout();
        } 
    }

    const { nameUser, user } = useContext(UserContext)
    const menu = [
        {
            label: (
                <NavLink to={routeConstants.HOME_ROUTE}>Trang chủ</NavLink>
            ),
            key: '1',
        },
        {
            label: <NavLink to={routeConstants.TODAY_ROUTE}>Hôm nay</NavLink>,
            key: '2'
        },
        {
            label: <NavLink to={routeConstants.MOVIE_ROUTE}>Phim đang chiếu</NavLink>,
            key: '3'
        },
        {
            label: <NavLink to={routeConstants.MOVIE_ROUTE}>Phim sắp chiếu </NavLink>,
            key: '4',
        },
        {
            label: <NavLink to={routeConstants.BRANCH_ROUTE}>Rạp chiếu</NavLink>,
            key: '5',
        },
        {
            label: <NavLink to={routeConstants.PROMOTION_ROUTE}>Ưu đãi</NavLink>,
            key: '6',
        },
        {
            label: <NavLink to={routeConstants.CONTACT_ROUTE}>Liên hệ</NavLink>,
            key: '7',
        },
        {
            label: 'Quản lý',
            key: '8',
            children: [
                {
                    label: <NavLink to={routeConstants.ADMIN_MOVIE_ROUTE}>Quản lý phim</NavLink>,
                    key: '9'
                },
                {
                    label: <NavLink to={routeConstants.ADMIN_BRANCH_ROUTE}>Quản lý chi nhánh</NavLink>,
                    key: '10'
                },
                {
                    label: 'Quản lý liên hệ',
                    key: '11'
                },


            ]
        }
    ]
    const items = [
        { 
            label: 'Thông tin tài khoản', 
            key: 'account-info',
            icon: <UserOutlined/>,
        },
        { 
            label: 'Lịch sử đặt vé', 
            key: 'booking-history',
            icon: <HistoryOutlined/>
        },
        {
            label: 'Phim đã lưu',
            key: 'wishlist',
            icon: <EditOutlined/>
        },
        {
            label: 'Đăng xuất',
            key: 'logout',
            icon: <LogoutOutlined/>
        }
    ]
    return (
        <Header className="header-wrapper">

            <Header className="header">
                <img className="logo" src="/hcmut.png" alt="logo"/>
                <Menu
                        className="menu"
                        mode="horizontal"
                        theme="dark"
                        items={menu}
                    />
                
            </Header>
            <div className="action">
                    {user.auth? 
                        <div className="user-wrapper">
                            <span>{nameUser}</span> 
                            <Dropdown 
                                menu={{ items, onClick }}
                                placement="bottomRight"
                            >
                                <div className="icon"><UserOutlined /></div>
                            </Dropdown>
                        </div>
                    : <Guest/>}


                    <Dropdown 
                        menu={{ items }}
                        placement="bottomRight"
                    >
                        <div className="icon"><BellOutlined/></div>
                    </Dropdown>
                </div>
        </Header>
    )
}

export default memo(HeaderComp);