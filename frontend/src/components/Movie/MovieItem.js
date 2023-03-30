import React, { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
import { Button, notification} from 'antd';
import {StarFilled, HeartFilled, HeartOutlined} from '@ant-design/icons'
import { save } from "../../services/ActionMovieService";


function MovieItem({movie, getMovies, type}) {
    const token = JSON.parse(localStorage.getItem("token"));
    const navigate = useNavigate()
    const handleViewDetail = () => {
        navigate(routeConstants.MOVIEDETAIL_ROUTE + `?id=${movie.id}`, {replace: false})
    }
    const handleBookTicket = () => {
        if (token) {
            navigate(routeConstants.BOOKTICKET_ROUTE + `?id=${movie.id}`, {replace: false})
        } else notification.warning({message: 'Vui lòng đăng nhập để đặt vé'})
    }
    
    const handleSave = () => {
        if (token) {
            save(movie.id)
                .then(result => {
                    if (result.isSuccess) getMovies();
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
                    <h1>{movie.name}</h1>
                    <div className="sub-desc">
                        <div className="left">

                            <span><StarFilled style={{color: "#eaaf19"}}/> {movie.rating || 0}</span>
                            
                            <span>{movie.country}</span>
                        </div>
                        <div className="right">
                            <span>{movie.duration || ""} phút</span>
                            <span onClick={handleSave}>{movie.saved? <HeartFilled style={{color: '#eaaf19'}}/> : <HeartOutlined/>}</span>
                            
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
                    {
                        type === "publish"?
                        <Button
                            type="secondary"
                            className="booking-button btn-secondary"
                            onClick={handleBookTicket}
                        >
                            Đặt vé
                        </Button>
                        : <></>
                    }
                    
                    
                </div>
            </div>
        </div>
    )
}
export default memo(MovieItem);