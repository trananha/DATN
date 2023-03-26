import React, { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
import { Button, notification} from 'antd';
import {StarFilled, HeartFilled, HeartOutlined} from '@ant-design/icons'
import { save } from "../../services/ActionMovieService";


function MovieItem({movie}) {
    const token = JSON.parse(localStorage.getItem("token"));
    const [data, setData] = useState(movie)
    const navigate = useNavigate()
    const handleViewDetail = () => {
        navigate(routeConstants.MOVIEDETAIL_ROUTE + `?id=${data.id}`, {replace: false})
    }
    const handleBookTicket = () => {
        navigate(routeConstants.BOOKTICKET_ROUTE + `?id=${data.id}`, {replace: false})
    }
    
    const handleSave = () => {
        if (token) {
            save(data.id)
                .then(result => {
                    if (result.isSuccess) setData(result.data);
                });
        }
        else notification.warning({
            message: 'Vui lòng đăng nhập để lưu phim',
        })
    }

    return (
        <div className="movie-item">
            <div className="poster"><img src={(movie && movie.attachment && `${movie.attachment.file_path}`) || "/poster.jpg"} alt="movie"/></div>
            <div className="movie-info">
                <div className="desc">
                    <h1>{data.name}</h1>
                    <div className="sub-desc">
                        <div className="left">

                            <span><StarFilled style={{color: "#eaaf19"}}/> {data.rating || 0}</span>
                            
                            <span>{data.country}</span>
                        </div>
                        <div className="right">
                            <span>{data.duration || ""} phút</span>
                            <span onClick={handleSave}>{data.saved? <HeartFilled style={{color: '#eaaf19'}}/> : <HeartOutlined/>}</span>
                            
                        </div>
                        
                    </div>
                </div>
                <div className="action">
                    <Button
                        type="primary"
                        onClick={handleViewDetail}
                    >
                        Chi tiết
                    </Button>
                    
                        <Button
                        type="secondary"
                        className="booking-button btn-secondary"
                        onClick={handleBookTicket}
                    >
                        Đặt vé
                    </Button>
                    
                </div>
            </div>
        </div>
    )
}
export default memo(MovieItem);