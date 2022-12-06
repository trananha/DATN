import React, {memo, useCallback, useState, useContext } from "react";
import { Input, Dropdown} from 'antd';
import UserIcon from "../assets/icon/UserIcon";
import NotiIcon from "../assets/icon/NotiIcon";
import Login from "./Modal/Login";
import { UserOutlined, EditOutlined, HistoryOutlined, LogoutOutlined } from '@ant-design/icons';
import { UserContext } from "./UserProvider";
import { useNavigate } from "react-router-dom";
const { Search } = Input;

function Header() {
    const navigate = useNavigate();
    const [loginModalVisible, setLoginModalVisible] = useState(false);
    const handleCloseLogin = useCallback (() => {
        setLoginModalVisible(false);
    }, [])
    const onClick = ({key}) => {
        if (key === 'account-info') {
            navigate('/account', { replace: true })
        } else if (key === 'wishlist') {
            navigate('/wishlist', { replace: true })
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
                suffix={<span/>}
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
                            <div><UserIcon className="user-icon"/></div>
                        </Dropdown>
                    </div>
                : <span onClick={() => setLoginModalVisible(true)}>Đăng nhập</span>}
            

                
                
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