import React, {memo} from "react";
import { Descriptions, Table, Button } from "antd";
function ProfileComp(props) {


    return (
        <div className="main-content">
            <div className="name-title">THÔNG TIN TÀI KHOẢN</div>
            <div className="profile-wrapper">
                <div className="box-shadow main-info">
                    <div className="avatar">
                        <img src="/avatar.jpg" alt="avatar"/>
                        <button className="btn">Thay đổi ảnh</button>
                        <h1>{props.name || "Lilly Sophie"}</h1>
                    </div>
                    <div className="user-info">
                        <Descriptions 
                            title="Thông tin người dùng"
                        >
                            <Descriptions.Item label="Tên đầy đủ">Nguyễn Thị Thanh Mai</Descriptions.Item>
                            <Descriptions.Item label="Tên đăng nhập">ThanhMai</Descriptions.Item>
                            <Descriptions.Item label="Mã tài khoản">00000000001</Descriptions.Item>
                            <Descriptions.Item label="Số điện thoại">12345678</Descriptions.Item>
                            <Descriptions.Item label="Email">abc@gmail.com</Descriptions.Item>
                            <Descriptions.Item label="Ngày sinh">01/01/2001</Descriptions.Item>
                            <Descriptions.Item label="Địa chỉ">Đường Lý Thường Kiệt, quận 10, thành phố Hồ Chí Minh</Descriptions.Item>
                        
                        
                        
                            
                        </Descriptions>
                        <div className="action">
                            <button className="btn">Sửa thông tin</button>
                            <button className="btn">Đổi mật khẩu</button>
                        </div>
                    </div>
                </div>
                
            </div>

            <div className="table">
                

            </div>
            
        </div>
    )
}
export default memo(ProfileComp);