import React, {memo, useState, useCallback, useEffect, useContext} from "react";
import { Descriptions, Table, Button, Avatar } from "antd";
import ChangeProfile from "./Modal/ChangeProfile";
import { getProfile } from "../services/GetProfileService";
import { UserContext } from "./UserProvider";
import { UserOutlined } from "@ant-design/icons";
function ProfileComp(props) {
    const {user} = useContext(UserContext);
    const token = user.token
    const [profile, setProfile] = useState({});

    const [isChangeProfileModalVisible, setIsChangeProfileModalVisible] = useState(false);
    const handleChangeProfileClose = useCallback(() => {
        setIsChangeProfileModalVisible(false);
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
        <div className="main-content">
            <div className="name-title">THÔNG TIN TÀI KHOẢN</div>
            <div className="profile-wrapper">
                <div className="box-shadow main-info">
                    <div className="avatar">
                        <Avatar size={140} icon={<UserOutlined />} />
                        <button className="btn">Thay đổi ảnh</button>
                        <h1>{profile.nickname || "No data"}</h1>
                    </div>
                    <div className="user-info">
                        <Descriptions 
                            title="Thông tin người dùng"
                        >
                            <Descriptions.Item label="Tên đầy đủ">{profile.full_name || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Tên đăng nhập">{profile.username || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Giới tính">{profile.gender || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Số điện thoại">{profile.phone || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Email">{profile.email || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Ngày sinh">{profile.birthday || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Địa chỉ">{profile.address || "No data"}</Descriptions.Item>
                        
                        
                        
                            
                        </Descriptions>
                        <div className="action">
                            <button 
                                onClick={() => setIsChangeProfileModalVisible(true)}
                                className="btn"
                            >Sửa thông tin</button>
                            <button className="btn">Đổi mật khẩu</button>
                        </div>
                        <ChangeProfile
                            onClose={handleChangeProfileClose}
                            isModalVisible={isChangeProfileModalVisible}
                        />
                    </div>
                </div>
                
            </div>

            <div className="table">
                

            </div>
            
        </div>
    )
}
export default memo(ProfileComp);