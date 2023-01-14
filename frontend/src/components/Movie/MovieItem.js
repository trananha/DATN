import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
import { Button } from 'antd';

function MovieItem(props) {
    const navigate = useNavigate()
    const handleViewDetail = () => {
        navigate(routeConstants.MOVIEDETAIL_ROUTE + `?id=${props.id}`, {replace: false})
    }

    return (
        <div className="movie-item">
            <div className="poster"><img src="/poster.jpg" alt="movie"/></div>
            <div className="movie-info">
                <div className="desc">

                    <h1>{props.name}</h1>
                    <span>Quốc gia: {props.country}</span>
                    <span>Đạo diễn: {props.director}</span>
                    <span>Nội dung: Lorem ipsum dolor sit amet, consectetur adipisicing elit.Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    </span>
                </div>
                <div className="action">
                    <Button
                        type="primary"
                        onClick={handleViewDetail}
                    >
                        Xem chi tiết
                    </Button>
                    <Button
                        type="secondary"
                        className="booking-button"
                    >
                        Đặt vé
                    </Button>
                </div>
            </div>
        </div>
    )
}
export default memo(MovieItem);