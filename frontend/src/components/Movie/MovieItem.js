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
        <div className="movie-item box-shadow">
            <img src="/poster.jpg" alt="movie"/>
            <div className="movie-info">
                <h1>{props.name}</h1>
                <span>Quốc gia: {props.country}</span>
                <div className="action">
                    <Button
                        type="primary"
                        onClick={handleViewDetail}
                    >
                        Xem chi tiết
                    </Button>
                    <Button
                        type="primary"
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