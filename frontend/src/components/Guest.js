import React, {memo, useCallback, useState, useContext } from "react";
import { Dropdown, Avatar} from 'antd';
import UserIcon from "../assets/icon/UserIcon";
import Login from "./Modal/Login";
import Signup from "./Modal/Signup";
import { useNavigate } from "react-router-dom";
import { UserOutlined, UserAddOutlined } from '@ant-design/icons';

function Guest() {
    const navigate = useNavigate();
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
            navigate('/login', { replace: false })
        } else if (key === 'signup') {
            navigate('/signup', { replace: false })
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
                    placement="bottomRight"
                >
                    <Avatar
                        size={40}
                        icon={<UserOutlined/>}
                    />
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