import React, {memo} from "react";
import { Input, Dropdown, Button } from 'antd';
import UserIcon from "../../assets/icon/UserIcon";
import NotiIcon from "../../assets/icon/NotiIcon";
import { UserOutlined, EditOutlined, HistoryOutlined } from '@ant-design/icons';
const { Search } = Input;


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
        label: (<Button
            type="primary"
            className="logout-button"
        >
            Đăng xuất
        </Button>),
        key: 'logout',
    }
  ];


function Header() {
    return (
        <div className="header-main">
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
                {/* <Dropdown
                    arrow
                    menu={{userMenu}}
                >
                    <UserIcon className="user-icon"/>
                </Dropdown> */}
                <Dropdown 
                    menu={{ items }}
                    arrow
                    placement="bottomRight"
                >
                    <div><UserIcon className="user-icon"/></div>
                </Dropdown>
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