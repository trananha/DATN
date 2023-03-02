import React, {memo, useState} from "react";
import {Row, Col, Button} from "antd"
function Step2({changeStep}) {
    const row = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
    const col = [...Array(10).keys()]
    console.log(col)
   


    return (
        <div className="step-2">
            <Row gutter={12} className="seat-wrapper">
                <Col lg={18} md={16} className="map border">
                    <div className="seat">
                        {
                            row.map((index, key) => <div className="seat-row" key={key}>
                                {col.map((item, key) => <div className="seat-item" key={key}>{index}{item}</div>)}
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

                            <div className="logo">
                                <img src="/hcmut.png" alt="logo"/>
                                
                            </div>
                            <div className="name">Conan Movie 6</div>
                        </div>
                        <div className="content">
                            <div className="content-item">
                                <span>Chi nhánh</span>
                                <h4>Chi nhánh 1</h4>
                            </div>
                            <div className="content-item">
                                <span>Phòng chiếu</span>
                                <h4>Phòng chiếu 1</h4>
                            </div>
                            <div className="content-item">
                                <span>Suất chiếu</span>
                                <h4>19:30 - 06/02/2023</h4>
                            </div>
                            <div className="list-seats">
                                <span>Ghế đã chọn:</span>
                                <div className="seats">
                                    <div className="content-item">
                                        <span>B6 - Ghế thường</span>
                                        <h4>60 000đ</h4>
                                    </div>
                                    <div className="content-item">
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
                    <Button 
                        onClick={() => changeStep(2)}
                        type="primary"
                    >Kế tiếp</Button>
                </Col>
                
            </Row>
        </div>
    )
}

export default memo(Step2);