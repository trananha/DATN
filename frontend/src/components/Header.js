import React, {memo, useCallback, useState } from "react";
import { Input, Dropdown, Button } from 'antd';
import UserIcon from "../assets/icon/UserIcon";
import NotiIcon from "../assets/icon/NotiIcon";
import Login from "./Modal/Login";
import { UserOutlined, EditOutlined, HistoryOutlined, LoginOutlined, UserAddOutlined } from '@ant-design/icons';
const { Search } = Input;

function Header() {
    const [loginModalVisible, setLoginModalVisible] = useState(false);
    const handleCloseLogin = useCallback (() => {
        setLoginModalVisible(false);
    })
    const onClick = ({key}) => {
        if (key === 'login') {
            setLoginModalVisible(true);
        }
    }

    const menu  = [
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
            label: (<Button
                type="primary"
                className="logout-button"
            >
                Đăng xuất
            </Button>),
            key: 'logout',
        }
    ];

    const items = [
        {
            label: 'Đăng nhập',
            key: 'login',
            icon: <LoginOutlined/>,
        },
        {
            label: 'Đăng ký',
            key: 'signup',
            icon: <UserAddOutlined/>
        },
    ]
    return (
        <div className="box-shadow header-main ">
            <div className="logo">
                <img src="/hcmut.png" alt="logo"/>
                <h1 className="title">BKU CINEMA</h1>
            </div>
            <div className="action">
                <Search 
                    className="search-panel"
                    placeholder="Tìm kiếm..." 
                    suffix={<span/>}
                />

                <Dropdown 
                    menu={{ items, onClick }}
                    arrow
                    placement="bottomRight"
                >
                    <div><UserIcon className="user-icon"/></div>
                </Dropdown>
                <Login
                    onClose={handleCloseLogin}
                    isModalVisible={loginModalVisible}
                />


                <Dropdown 
                    menu={{ items }}
                    arrow
                    placement="bottomRight"
                >
                    <div><NotiIcon className="noti-icon"/></div>
                </Dropdown>

                
                
            </div>
        </div>
    )
}

export default memo(Header);