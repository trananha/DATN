import React, {memo, useCallback, useState, useContext } from "react";
import { Input, Dropdown} from 'antd';
import Guest from "./Guest";
import { UserOutlined, EditOutlined, HistoryOutlined, LogoutOutlined, BellOutlined } from '@ant-design/icons';
import { UserContext } from "./UserProvider";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/ProfileService";
const { Search } = Input;

function Header() {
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
        <div className="box-shadow header-main ">
            <Search
                className="search-panel"
                placeholder="Tìm kiếm..."
                allowClear
                enterButton="Tìm kiếm"
                size="large"
            />
            <div className="action">
                
                {user.auth? 
                    <div className="user-wrapper">
                        <span>{nameUser}</span> 
                        <Dropdown 
                            menu={{ items, onClick }}
                            arrow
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
        </div>
    )
}

export default memo(Header);