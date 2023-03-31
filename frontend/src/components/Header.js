import React, {memo, useCallback, useContext, useState } from "react";
import { Dropdown, Layout, Menu} from 'antd';
import Guest from "./Guest";
import Profile from "./Profile";
import routeConstants from '../utils/routeConstants';
import {NavLink} from "react-router-dom";
import { UserOutlined, EditOutlined, HistoryOutlined, LogoutOutlined } from '@ant-design/icons';
import { UserContext } from "./UserProvider";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/ProfileService";
const {Header} = Layout
function HeaderComp() {
    const navigate = useNavigate();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const handleCloseDrawer = useCallback(() => {
        setIsDrawerOpen(false)
    }, [])
    
    
    const handleLogout = () => {
        logout();
        localStorage.removeItem('token');
        navigate('/', { replace: true });
        window.location.reload();

    }

    const onClick = ({key}) => {
        if (key === 'account-info') {
            setIsDrawerOpen(true);
        } else if (key === 'wishlist') {
            navigate('/wishlist', { replace: true })
        } else if (key === 'logout') {
            handleLogout();
        } else if (key === 'history') {
            navigate('/history', {replace: false})
        }
    }

    const { nameUser, user } = useContext(UserContext)
    const menu = [
        {
            label: (
                <NavLink to={routeConstants.HOME_ROUTE}>TRANG CHỦ</NavLink>
            ),
            key: '1',
        },
        {
            label: <NavLink to={routeConstants.MOVIE_ROUTE}>PHIM ĐANG CHIẾU</NavLink>,
            key: '2'
        },
        {
            label: <NavLink to={routeConstants.UPCOMING_ROUTE}>PHIM SẮP CHIẾU</NavLink>,
            key: '3',
        },
        {
            label: <NavLink to={routeConstants.GENRE_ROUTE}>THỂ LOẠI</NavLink>,
            key: '4',
        },
        {
            label: <NavLink to={routeConstants.CONTACT_ROUTE}>LIÊN HỆ</NavLink>,
            key: '5',
        },
        {
            label: <NavLink to={routeConstants.NEWS_ROUTE}>TIN TỨC</NavLink>,
            key: '6',
        },
        {
            label: 'QUẢN LÝ',
            key: '7',
            children: [
                {
                    label: <NavLink to={routeConstants.ADMIN_MOVIE_ROUTE}>QUẢN LÝ PHIM</NavLink>,
                    key: '8'
                },
                {
                    label: <NavLink to={routeConstants.ADMIN_BRANCH_ROUTE}>QUẢN LÝ CHI NHÁNH</NavLink>,
                    key: '9'
                },
                {
                    label:<NavLink to={routeConstants.ADMIN_CONTACT_ROUTE}>QUẢN LÝ LIÊN HỆ</NavLink>,
                    key: '10'
                },
                {
                    label:<NavLink to={routeConstants.ADMIN_SHOWTIME_ROUTE}>QUẢN LÝ SUẤT CHIẾU</NavLink>,
                    key: '11'
                },
                {
                    label:<NavLink to={routeConstants.ADMIN_SCHEDULING_ROUTE}>LẬP LỊCH CHIẾU</NavLink>,
                    key: '12'
                },
                {
                    label:<NavLink to={routeConstants.ADMIN_NEWS_ROUTE}>QUẢN LÝ TIN TỨC</NavLink>,
                    key: '13'
                },
                {
                    label:<NavLink to={routeConstants.ADMIN_TICKET_ROUTE}>QUẢN LÝ VÉ</NavLink>,
                    key: '14'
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
            key: 'history',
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
                <img className="logo" src="/logo.png" alt="logo"/>
                <Menu
                        className="menu"
                        mode="horizontal"
                        theme="dark"
                        items={user.admin? menu : menu.slice(0,6)}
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
            </div>
            <Profile
                onClose={handleCloseDrawer}
                open={isDrawerOpen}
            />
        </Header>
    )
}

export default memo(HeaderComp);