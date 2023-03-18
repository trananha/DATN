import React, {memo, useState} from "react";
import { DatePicker, Button, Row, Col } from "antd";
import { filterShowtimes } from "../../services/ShowtimeService";
function Step1({data}) {

    const step1Data = useState({});
    
    const handleFilterDate = (date, dateString) => {
        console.log(dateString);
        const filterData = {
            movie_id: data.id,
            date: dateString
        }
        filterShowtimes(filterData)
            .then(result => {
                if (result.isSuccess) console.log(result.data)
            })

    }

    const fakeData = [
        {
            branch: 'Chi nhánh 1',
            showtimes: [
                '17:00',
                '19:30',
                '22:00',
            ]
        },

    ]
    return (
        <Row gutter={12} className="step-1">
            <Col md={8} xs={24}><img src="/poster.jpg" alt="pic" className="box-shadow"/></Col>
            
            <Col md={16} xs={24} className="showtime">
                
                <div className="filter">

                    <DatePicker
                        placeholder="Chọn ngày"
                        className="select-date"
                        onChange={handleFilterDate}
                        format="DD-MM-YYYY"

                    />
                    <Button
                        type="primary"
                        onClick={handleFilterDate}

                    >Áp dụng</Button>

                </div>
                <div className="list-showtime border">
                    {
                        fakeData? <div className="showtimes">
                            {
                                fakeData.map((item, index) => 
                                    <div className="branch-item list-times" key={index}>
                                        <div className="branch-name">{item.branch}</div>
                                        <ul className="time">
                                            {item.showtimes.map((item, index) => <li key={index}>{item}</li>)}
                                        </ul>
                                    </div>
                                )
                            }
                        </div>
                        : <span>Hiện chưa có lịch chiếu cho phim</span>
                    }
                </div>
            </Col>
        </Row>
    )
}

export default memo(Step1);