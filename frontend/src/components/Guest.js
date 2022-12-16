import React, {memo, useCallback, useState, useContext } from "react";
import { Dropdown} from 'antd';
import UserIcon from "../assets/icon/UserIcon";
import Login from "./Modal/Login";
import Signup from "./Modal/Signup";
import { UserOutlined, UserAddOutlined } from '@ant-design/icons';

function Guest() {
    const [loginModalVisible, setLoginModalVisible] = useState(false);
    const handleCloseLogin = useCallback (() => {
        setLoginModalVisible(false);
    }, []);

    const [signupModalVisible, setSignupModalVisible] = useState(false);
    const handleCloseSignup = useCallback (() => {
        setSignupModalVisible(false);
    }, []);

    const onClick = ({key}) => {
        if (key === 'login') {
            setLoginModalVisible(true);
        } else if (key === 'signup') {
            setSignupModalVisible(true);
        }
    }

    const items = [
        { 
            label: 'Đăng nhập', 
            key: 'login',
            icon: <UserOutlined/>,
        },
        { 
            label: 'Đăng ký', 
            key: 'signup',
            icon: <UserAddOutlined/>
        },
    ]
    return (
            <div>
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
                    setSignupModalVisible={setSignupModalVisible}
                />
                <Signup
                    onClose={handleCloseSignup}
                    isModalVisible={signupModalVisible}
                />
            </div>
    )
}

export default memo(Guest);