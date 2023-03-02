import React, {memo, useState, useCallback, useEffect, useContext} from "react";
import { Descriptions, Table, Button, Avatar } from "antd";
import ChangeProfile from "./Modal/ChangeProfile";
import ChangePassWord from "./Modal/ChangePassWord";
import { getProfile } from "../services/GetProfileService";
import { UserContext } from "./UserProvider";
import { UserOutlined } from "@ant-design/icons";
import { parsePath } from "react-router-dom";
function ProfileComp(props) {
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
        <div className="main-content">
            <div className="name-title">THÔNG TIN TÀI KHOẢN</div>
            <div className="profile-wrapper">
                <div className="avatar border">
                    <Avatar size={140} icon={<UserOutlined />} />
                    <Button type="secondary">THAY ĐỔI ẢNH</Button>
                    <h1>{profile.nickname || "No data"}</h1>
                    <div className="number">
                        <div className="number-item">
                            <div>Cấp độ</div>
                            <span className="count">8</span>
                        </div>
                        <div className="number-item">
                            <div>Tiêu dùng</div>
                            <span className="count">1000000</span>
                        </div>
                        <div className="number-item">
                            <div>Điểm</div>
                            <span className="count">8</span>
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
                        <ChangeProfile
                            onClose={handleChangeProfileClose}
                            isModalVisible={isChangeProfileModalVisible}
                        />
                         <ChangePassWord
                            onClose={handleChangePassWordClose}
                            isModalVisible={isChangePassWordModalVisible}
                        />

                </div>
                <div className="box-shadow main-info">
                    
                    <div className="user-info border">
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
                    </div>
                    
                    <div className="history border">
                        <h1>Miêu tả</h1>
                        <span>Không có miêu tả</span>
                        
                    </div>
                </div>
                
            </div>

            <div className="table">
                

            </div>
            
        </div>
    )
}
export default memo(ProfileComp);