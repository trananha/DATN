import React, {memo, useEffect} from "react";
import {Row, Col} from "antd"



function Bill({showtime, seats}) {
    const movie = showtime.movie;
    const link = movie && movie.attachment && movie.attachment.file_path

    return (
        <Row className="ticket border">
            <Col xs={10} className="poster" style={{padding: 0}}>
                <div>
                    <img src={link || "/poster.jpg"} alt="poster"/>

                </div>
            </Col>
            <Col xs={14} className="bill-temp">
                <div className="header">
                    <div className="name">{movie.name || ""}</div>
                </div>
                <div className="content">
                    <div className="content-item">
                        <span>Chi nhánh</span>
                        <h4>{showtime.branch || ""}</h4>
                    </div>
                    <div className="content-item">
                        <span>Phòng chiếu</span>
                        <h4>{showtime.room.name || ""}</h4>
                    </div>
                    <div className="content-item">
                        <span>Suất chiếu</span>
                        <h4>{showtime.show_time || ""} - {showtime.date}</h4>
                    </div>
                    <div className="list-seats">
                        <div className="seats">
                            {seats.map((item, index) => 
                                    <div className="content-item seat" key={index}>
                                        <span>{item.chair.name} - {item.chair.chair_type}</span>
                                        <h4>{item.chair.chair_type == 'VIP'? '4 $' : '3 $'}</h4>
                                    </div>)    
                            }

                        </div>

                    </div>
                    <div className="content-item total">
                        <span>Tổng</span>
                        <h4>{(seats.filter(item => item.chair.chair_type == 'VIP').length * 4 
                        +seats.filter(item => item.chair.chair_type != 'VIP').length * 3 
                        ) || 0} $</h4>
                    </div>
                </div>
            </Col>
            

        </Row>)
}
export default memo(Bill)