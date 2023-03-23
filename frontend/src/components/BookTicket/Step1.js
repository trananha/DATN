import React, {memo, useEffect, useState} from "react";
import { DatePicker, Button, Row, Col } from "antd";
import { filterShowtimes, getShowtimesOfAMovie } from "../../services/ShowtimeService";
import { groupShowtimes } from "../../utils/function";
function Step1({data, chooseShowtime}) {
    console.log(data)
    const [showtimes, setShowtimes] = useState([])
    const [date, setDate] = useState('');
    
    const handleFilterDate = (date, dateString) => {

        const filterData = {
            movie_id: data.id,
            date: dateString
        }
        if (dateString) {
            setDate(dateString)
            filterShowtimes(filterData)
                .then(result => {
                    if (result.isSuccess){
                        setShowtimes(result.data.map(item => ({
                            ...item,
                            branch: item.room.branch.name
                        })))
                        
                    }
                })
        }

    }
    useEffect(() => {
        if (data.date) {
            const filterData = {
                movie_id: data.id,
                date: data.date
            }
            console.log(filterData)
            filterShowtimes(filterData)
                .then(result => {
                    if (result.isSuccess){
                        setShowtimes(result.data.map(item => ({
                            ...item,
                            branch: item.room.branch.name
                        })))
                        
                    }
                })
        }
    },[])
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
                        showtimes? <div className="showtimes">
                            {
                                groupShowtimes(showtimes).map((branch, index) => 
                                    <div className="branch-item list-times" key={index}>
                                        <div className="branch-name">{branch.name}</div>
                                        <ul className="time">
                                            {branch[branch.name].map((item, index) => 
                                                <li 
                                                    key={index}
                                                    onClick={() => chooseShowtime(item, date)}
                                                >
                                                    {item.show_time}
                                                </li>
                                            )}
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