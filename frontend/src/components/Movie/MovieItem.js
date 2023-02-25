import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
import { Button} from 'antd';

function MovieItem(props) {
    const navigate = useNavigate()
    const handleViewDetail = () => {
        navigate(routeConstants.MOVIEDETAIL_ROUTE + `?id=${props.id}`, {replace: false})
    }
    const handleBookTicket = () => {
        navigate(routeConstants.BOOKTICKET_ROUTE + `?id=${props.id}`, {replace: false})
    }

    return (
        <div className="movie-item">
            <div className="poster"><img src="/poster.jpg" alt="movie"/></div>
            <div className="movie-info">
                <div className="desc">
                    <h1>{props.name}</h1>
                    <span>
                        <span>Thời lượng: </span> {props.duration} phút
                    </span>
                </div>
                <div className="action">
                    <Button
                        type="primary"
                        onClick={handleViewDetail}
                    >
                        Xem chi tiết
                    </Button>
                    {
                        props.type === "publish"? <Button
                        type="secondary"
                        className="booking-button btn-secondary"
                        onClick={handleBookTicket}
                    >
                        Đặt vé
                    </Button> : <></>
                    }
                    
                </div>
            </div>
        </div>
    )
}
export default memo(MovieItem);