import React, {memo} from "react";
import {Row, Col} from "antd"
function Step2({data}) {
    const showtime = data.showtime
    const row = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
    const col = [...Array(10).keys()]


    return (
        <div className="step-2">
            <Row gutter={12} className="seat-wrapper">
                <Col lg={18} md={16} className="map border">
                    <div className="seat">
                        {
                            row.map((index, key) => <div className="seat-row" key={key}>
                                {col.map((item, key) => 
                                    <div 
                                        className="seat-item" 
                                        key={key}
                                    
                                    >{index}{item}</div>)}
                            </div>)
                        }
                    </div>
                    <div className="screen">Màn hình</div>
                    
                </Col>
                <Col lg={6} md={8} className="info">
                    <div className="explain border">
                        <div className="row">

                            <div className="item vacance">
                                <div></div> Có thể chọn
                            </div>
                            <div className="item book">
                                <div></div> Ghế đã chọn
                            </div>
                        </div>
                        <div className="row">

                            <div className="item unable">
                                <div></div> Không thể chọn
                            </div>
                            <div className="item VIP">
                                <div></div> Ghế VIP
                            </div>
                        </div>
                    </div>
                    <div className="bill-temp border">
                        <div className="header">
                            <div className="name">{showtime.movie.name || ""}</div>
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
                                <h4>{showtime.time | ""} - {showtime.date || ""}</h4>
                            </div>
                            <div className="list-seats">
                                <div className="seats">
                                    <div className="content-item seat">
                                        <span>B6 - Ghế thường</span>
                                        <h4>60 000đ</h4>
                                    </div>
                                    <div className="content-item seat">
                                        <span>A5 - Ghế VIP</span>
                                        <h4>100 000đ</h4>
                                    </div>

                                </div>

                            </div>
                            <div className="content-item total">
                                <span>Tổng</span>
                                <h4>160 000đ</h4>
                            </div>
                        </div>

                    </div>
                </Col>
                
            </Row>
        </div>
    )
}

export default memo(Step2);