import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";
import { Button, Row, Col } from 'antd';

function MovieItem(props) {
    const navigate = useNavigate()
    const handleViewDetail = () => {
        navigate(routeConstants.MOVIEDETAIL_ROUTE + `?id=${props.id}`, {replace: false})
    }
    const handleBookTicket = () => {
        navigate(routeConstants.BOOKTICKET_ROUTE + `?id=${props.id}`, {replace: false})
    }

    return (
        <Row className="movie-item">
            <Col sm={12} className="poster"><img src="/poster.jpg" alt="movie"/></Col>
            <Col sm={12} className="movie-info">
                <div className="desc">

                    <h1>{props.name}</h1>
                    <span>
                        <span>Quốc gia: </span> {props.country}
                    </span>
                    <span>
                        <span>Thời lượng: </span> {props.duration} phút
                    </span>
                    <span className="content">
                        <span>Nội dung: </span> {props.description}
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
                        className="booking-button btn-secondary"
                        onClick={handleBookTicket}
                    >
                        Đặt vé
                    </Button>
                </div>
            </Col>
        </Row>
    )
}
export default memo(MovieItem);