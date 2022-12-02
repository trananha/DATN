import {React, memo, useState, useCallback, useEffect} from "react";
import RateModal from "./Modal/Rate";
import HideModal from "./Modal/Hide";
import { useLocation } from "react-router-dom";
import { getDetailMovie } from "../services/GetMoviesService";
import { notification } from "antd";

const fakeTags = [
    'Hành động',
    'Mecha',
    'Viễn tưởng',
    'Tình cảm',
    'Hoạt hình',
    'Anime',
    'Chiến tranh',
]

function MovieDetailComp() {
    const movieID = useLocation().search;
    const uid = new URLSearchParams(movieID).get("uid");

    const [isRateModalVisible, setIsRateModalVisible] = useState(false);
    const handleRateClose = useCallback(() => {
        setIsRateModalVisible(false);
    }, [])

    const [isHideModalVisible, setHideModalVisible] = useState(false);
    const handleHideClose = useCallback(() => {
        setHideModalVisible(false);
    }, [])


    useEffect(() => {
        console.log(uid)
        getDetailMovie(uid)
            .then(result => {
                if (result.isSuccess) console.log(result);
                else notification.error({
                    message: 'Lấy thông tin phim thất bại'
                })
            })
    }, [])

    return (
        <div className="main-content movie-detail">
            <div className="main-info">
                <div className="poster">
                    <img src="/example.jpg" alt="pic" className="box-shadow"/>
                    <div className="action">
                        <button 
                            className="btn box-shadow"
                            
                        >
                            QUAN TÂM
                        </button>
                        <button 
                            className="hide-movie btn box-shadow"
                            onClick={() => setHideModalVisible(true)}
                        >
                            ẨN PHIM
                        </button>
                        <HideModal
                            onClose={handleHideClose}
                            isModalVisible={isHideModalVisible}
                        />
                        
                    </div>
                </div>
                
                <div className="desc">
                    <div className="title box-shadow">
                        <span>EIGHTY SIX</span>
                        <div>
                            <button className="btn">ĐẶT VÉ</button>
                            <button 
                                className="btn rate-btn"
                                onClick={() => setIsRateModalVisible(true)}
                            >
                                ĐÁNH GIÁ
                            </button>
                        </div>
                        
                        <RateModal
                            onClose={handleRateClose}
                            isModalVisible={isRateModalVisible}
                        />

                        
                    </div>
                    <div className="sub-info">
                        <div className="detail box-shadow">
                            <h1>Thông tin chung</h1>
                            <div className="desc-item">
                                Ngày công chiếu: <span className="value">22/10/2012</span>
                            </div>
                            <div className="desc-item">
                                Quốc gia: <span className="value">Nhật Bản</span>
                            </div>
                            <div className="desc-item">
                                Hình thức: <span className="value">Lồng tiếng, Thuyết minh, Phụ đề</span>
                            </div>
                            <div className="desc-item">
                                Hãng sản suất: <span className="value">A1-Pictures</span>
                            </div>
                            <div className="desc-item">
                                Đánh giá: <span className="value">9.92 / 10 (1122)</span>
                            </div>
                            <div className="desc-item">
                                Diễn viên: <span className="value">Vladilena Milize, Shinei Nouzen, Anju Emma</span>
                            </div>
                            <div className="desc-item">
                                Đạo diễn: <span className="value">Ishii Toshimasa</span>
                            </div>
                            <div className="desc-item">
                                Thời lượng: <span className="value">110 phút</span>
                            </div>
                        </div>
                        <div className="story box-shadow">
                            <h1>Nội dung phim</h1>
                            Cộng hòa San Magnolia đã bị tấn công bởi người hàng xóm láng giềng. 
                            Đó là một đế chế. 
                            Ngoài 85 quận của Cộng hòa còn có "quận 86 không tồn tại", nơi mà những nam nữ thanh niên ưu tú tiếp tục chiến đấu. 
                            Sheen chỉ đạo chiến đấu những chiến sĩ trẻ đánh bom liều chết, còn Lena là quản lý của một biệt đội "người chăm sóc" từ hậu phương xa xôi. 
                            Câu chuyện này là về cuộc chiến tranh bi thảm giữa hai nhân vật chính trên.
                        </div>
                    </div>
                    <div className="tags">
                        {
                            fakeTags.map((item, key) => <button key={key}>{item}</button>)
                        }
                    </div>
                    <div className="action-2">
                        <div className="booking-number box-shadow">
                            12 242 người đã đặt vé
                        </div>
                        

                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default memo(MovieDetailComp);