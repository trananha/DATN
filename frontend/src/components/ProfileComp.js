import React, {memo} from "react";

function ProfileComp(props) {
    return (
        <div className="main-content profile-wrapper">
            <div className="profile-wrapper">
                <div className="avatar">
                    <img src="/avatar.jpg" alt="avatar"/>
                    <button className="btn box-shadow">Thay đổi ảnh</button>
                    <h1>{props.name || "Lilly Sophie"}</h1>
                </div>
                <div className="data">
                    <div className="data-item box-shadow">
                        <span className="data-title">Cấp độ thành viên</span>
                        <h1 className="data-value">{props.level || "0"}</h1>
                    </div>
                    <div className="data-item box-shadow">
                        <span className="data-title">Điểm tích luỹ</span>
                        <h1 className="data-value">{props.score || "0"}</h1>
                    </div>
                    <div className="data-item box-shadow">
                        <span className="data-title">Tổng chi tiêu</span>
                        <h1 className="data-value">{props.consume || "0"}</h1>
                    </div>
                </div>
                <div className="info">
                    <div className="desc box-shadow">
                        <h1>Thông tin thành viên</h1>
                        <div className="desc-item">
                            Tên tài khoản: <span className="value">{props.fullname || "Lilly Sophie"}</span>
                        </div>
                        <div className="desc-item">
                            Tên đăng nhập: <span className="value">{props.username || "Lilly_Sophie"}</span>
                        </div>
                        <div className="desc-item">
                            Mã tài khoản: <span className="value">{props.id || "00001"}</span>
                        </div>
                        <div className="desc-item">
                            Số điện thoại: <span className="value">{props.phone || "123456"}</span>
                        </div>
                        <div className="desc-item">
                            Email: <span className="value">{props.email || "abc@gmail.com"}</span>
                        </div>
                        <div className="desc-item">
                            Ngày sinh: <span className="value">{props.birthday || "01/01/2001"}</span>
                        </div>
                        <div className="desc-item">
                            Địa chỉ: <span className="value">{props.address || "Hồ Chí Minh"}</span>
                        </div>
                        
                    </div>
                    <div className="action">
                        <button className="box-shadow btn">Đổi mật khẩu</button>
                        <button className="box-shadow btn">Sửa thông tin</button>
                    </div>
                </div>
            </div>
            
        </div>
    )
}
export default memo(ProfileComp);