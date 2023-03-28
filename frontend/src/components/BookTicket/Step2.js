import React, {memo, useEffect, useState, useContext} from "react";
import {Row, Col, Button, notification} from "antd";
import { getSeats } from "../../services/SeatService";
import { groupSeats } from "../../utils/function";
import { createTicket } from "../../services/TicketService";
import {UserContext} from "./../UserProvider";
function Step2({data, saveSeat}) {
    const {user} = useContext(UserContext);
    console.log(data)
    const showtime = data.showtime
    const [seats, setSeats] = useState([]);
    const [rowSeats, setRowSeats] = useState([]);
    
    const [seatChecked, setSeatChecked] = useState([]);

    const handleSelectSeat = seat => {
        if (!seatChecked.includes(seat.uid)) {
            setSeatChecked([
                ...seatChecked,
                seat.uid
            ])
        } else {
            setSeatChecked(seatChecked.filter(item => item !== seat.uid))
        }
    }

    const handleCreateTicket = () => {
        const submit = {
            showtime_uid: showtime.uid,
            seat_uid: seatChecked && seatChecked.join(',')
        }
        saveSeat(seatChecked);
        // createTicket(submit, user.token)
        //     .then(result => {
        //         console.log(result.data);
        //         if (result.isSuccess) notification.success({message: "Đã tạo đơn đặt vé"})
        //     })
        
    }

    useEffect(() => {
        getSeats(showtime.uid)
            .then(result => {
                setSeats(result.data);
                setRowSeats(groupSeats(result.data, showtime.room.num_row, showtime.room.num_column));
            })
    }, [])
    console.log(seatChecked)

    return (
        <div className="step-2">
            <Row gutter={12} className="seat-wrapper">
                <Col lg={18} md={16}>
                    <div className="map border">

                        <div className="seat">
                            {
                                rowSeats
                                    .map((row, key) => 
                                        <div className="seat-row" key={key}>
                                            {row.map((item, key) => 
                                                <div 
                                                    className={`seat-item ${item.chair.chair_type === "VIP"? 'VIP': ''} ${item.chair.status !== "Bình thường"? 'disabled': ''}  
                                                    ${item.is_booked? 'booked': ''} ${(item.chair.status === 'Bình thường' && !item.is_booked && !seatChecked.includes(item.uid))? 'empty': ''} 
                                                    ${seatChecked.includes(item.uid)? 'checked': ''}`}
                                                    key={key}
                                                    onClick={() => handleSelectSeat(item)}
                                                >
                                                    {item.chair.name || ""}
                                                </div>)
                                            }
                                        </div>
                                    )
                            }
                        </div>
                        <div className="screen">Màn hình</div>
                    </div>
                    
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
                    <div className="bill border">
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
                                <h4>{showtime.show_time || ""} - {showtime.date}</h4>
                            </div>
                            <div className="list-seats">
                                <div className="seats">
                                    {seats.filter(item => seatChecked.includes(item.uid))
                                        .map((item, index) => 
                                            <div className="content-item seat" key={index}>
                                                <span>{item.chair.name} - {item.chair.chair_type}</span>
                                                <h4>60 000đ</h4>
                                            </div>)    
                                    }

                                </div>

                            </div>
                            <div className="content-item total">
                                <span>Tổng</span>
                                <h4>160 000đ</h4>
                            </div>
                        </div>

                    </div>
                    <Button
                        type="primary"
                        onClick={handleCreateTicket}
                    >
                        Xác nhận
                    </Button>
                </Col>
               
            </Row>
        </div>
    )
}

export default memo(Step2);