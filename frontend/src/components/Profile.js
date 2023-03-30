import React, {memo, useState, useContext, useEffect, useCallback } from "react";
import { Drawer, Button, Avatar } from "antd";
import ChangeProfile from "./Modal/ChangeProfile";
import ChangePassWord from "./Modal/ChangePassWord";
import { getProfile } from "../services/GetProfileService";
import { UserContext } from "./UserProvider";
import { UserOutlined } from "@ant-design/icons";


function Profile({onClose, open}) {
    const {user} = useContext(UserContext);
    const token = user.token
    const [profile, setProfile] = useState({});

    const [isChangeProfileModalVisible, setIsChangeProfileModalVisible] = useState(false);
    const handleChangeProfileClose = useCallback(() => {
        setIsChangeProfileModalVisible(false);
    }, [])

    const [isChangePassWordModalVisible, setIsChangePassWordModalVisible] = useState(false);
    const handleChangePassWordClose = useCallback(() => {
        setIsChangePassWordModalVisible(false);
    }, [])

    useEffect(() => {
        if (token) {

            getProfile(token)
                .then(result => {
                    if (result.isSuccess) setProfile(result.data)
                })
        }
    }, [token])

    return (
        <Drawer 
            placement="right"
            width={320}
            onClose={onClose}
            open={open}
            title="Thông tin cá nhân"
        >
            <div className="profile">
                <div className="avatar">

                    <Avatar size={100} icon={<UserOutlined />} />
                    <Button type="secondary">THAY ĐỔI ẢNH</Button>
                    <span className="name-user">{profile.nick_name || "No data"}</span>
                </div>
                <div className="info">
                    <div className="info-item">
                        <span>Tên đầy đủ: </span>{profile.full_name || ""}
                    </div>
                    <div className="info-item">
                        <span>Tên đăng nhập: </span>{profile.username || ""}
                    </div>
                    <div className="info-item">
                        <span>Giới tính: </span>{profile.gender || ""}
                    </div>
                    <div className="info-item">
                        <span>Số điện thoại: </span>{profile.phone || ""}
                    </div>
                    <div className="info-item">
                        <span>Email: </span>{profile.email || ""}
                    </div>
                    <div className="info-item">
                        <span>Địa chỉ: </span>{profile.address || ""}
                    </div>
                </div>
                <div className="action">
                    <Button 
                        onClick={() => setIsChangeProfileModalVisible(true)}
                        type="primary"
                    >SỬA THÔNG TIN</Button>
                    <Button type="secondary"
                        onClick={() => setIsChangePassWordModalVisible(true)}
                    >ĐỔI MẬT KHẨU</Button>
                </div>
            </div>
               
                <ChangeProfile
                    onClose={handleChangeProfileClose}
                    isModalVisible={isChangeProfileModalVisible}
                    profile={profile}
                />
                <ChangePassWord
                    onClose={handleChangePassWordClose}
                    isModalVisible={isChangePassWordModalVisible}
                />

        </Drawer>
    )
}

export default memo(Profile);