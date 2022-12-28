import React, {memo, useState, useCallback, useEffect, useContext} from "react";
import { Descriptions, Table, Button } from "antd";
import ChangeProfile from "./Modal/ChangeProfile";
import { getProfile } from "../services/GetProfileService";
import { UserContext } from "./UserProvider";
function ProfileComp(props) {
    const {user} = useContext(UserContext);
    const token = user.token

    const [isChangeProfileModalVisible, setIsChangeProfileModalVisible] = useState(false);
    const handleChangeProfileClose = useCallback(() => {
        setIsChangeProfileModalVisible(false);
    }, [])

    const [data, setData] = useState({});
    useEffect(() => {
        getProfile(token)
            .then(result => setData(result.data))
    }, [token])


    return (
        <div className="main-content">
            <div className="name-title">THÔNG TIN TÀI KHOẢN</div>
            <div className="profile-wrapper">
                <div className="box-shadow main-info">
                    <div className="avatar">
                        <img src="/avatar.jpg" alt="avatar"/>
                        <button className="btn">Thay đổi ảnh</button>
                        <h1>{data.nick_name || "No data"}</h1>
                    </div>
                    <div className="user-info">
                        <Descriptions 
                            title="Thông tin người dùng"
                        >
                            <Descriptions.Item label="Tên đầy đủ">{data.full_name || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Tên đăng nhập">{data.username || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Giới tính">{data.gender || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Số điện thoại">{data.phone || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Email">{data.email || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Ngày sinh">{data.birthday || "No data"}</Descriptions.Item>
                            <Descriptions.Item label="Địa chỉ">{data.address || "No data"}</Descriptions.Item>
                        
                        
                        
                            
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