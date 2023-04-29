import React, {memo, useState, useEffect, useCallback } from "react";
import { Drawer, Button, Avatar, notification } from "antd";
import ChangeProfile from "./Modal/ChangeProfile";
import ChangePassWord from "./Modal/ChangePassWord";
import AddImage from "./Modal/AddImage";
import { getProfile } from "../services/GetProfileService";
import { setAvatar } from "../services/ProfileService";


function Profile({onClose, open}) {

    const [attachment, setAttachment] = useState();


    const [profile, setProfile] = useState({});

    const [isChangeProfileModalVisible, setIsChangeProfileModalVisible] = useState(false);
    const handleChangeProfileClose = useCallback(() => {
        setIsChangeProfileModalVisible(false);
    }, [])

    const [isChangePassWordModalVisible, setIsChangePassWordModalVisible] = useState(false);
    const handleChangePassWordClose = useCallback(() => {
        setIsChangePassWordModalVisible(false);
    }, [])

    const handleGetProfile = useCallback(() => {
            setAttachment();
            getProfile()
                .then(result => {
                    if (result.isSuccess) setProfile(result.data)
                })

        
    }, [])

    const handleSetAvatar = () => {
        if (attachment) {
            setAvatar({file: attachment})
                .then(result => {
                    if (result.isSuccess) {
                        window.location.reload();
                        notification.success({message: 'Cập nhật ảnh đại diện thành công'});
                    }
                })
        } else notification.warning({message: 'Vui lòng chọn ảnh!'})
    }

    useEffect(() => {
        handleGetProfile();
    }, [open, handleGetProfile])
    console.log(profile)
    return (
        <Drawer 
            placement="right"
            width={360}
            onClose={onClose}
            open={open}
            title="Thông tin cá nhân"
        >
            <div className="profile">
                <div className="avatar">

                    <Avatar 
                        size={100} 
                        //icon={<UserOutlined />} 
                        src={profile?.avatar?.file_path || ""}
                    />
                    <div className="select-avatar">
                        <AddImage
                            image={attachment}
                            setAttachment={setAttachment}
                        />

                    </div>
                   
                    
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
                        <span>Biệt danh: </span>{profile.nick_name || ""}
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
                        onClick={handleSetAvatar}
                    >ĐỔI ẢNH</Button>
                </div>
                <div className="select-avatar">
                   
                  

                </div>
                
            </div>
                {
                    isChangeProfileModalVisible &&
                    <ChangeProfile
                        onClose={handleChangeProfileClose}
                        isModalVisible={isChangeProfileModalVisible}
                        profile={profile}
                        handleGetProfile={handleGetProfile}
                    />
                }
                {
                    isChangePassWordModalVisible &&
                    <ChangePassWord
                        onClose={handleChangePassWordClose}
                        isModalVisible={isChangePassWordModalVisible}
                    />

                }

        </Drawer>
    )
}

export default memo(Profile);