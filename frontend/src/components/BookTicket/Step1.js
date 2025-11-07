import React, {memo, useEffect, useState} from "react";
import { DatePicker, Row, Col } from "antd";
import { filterShowtimes} from "../../services/ShowtimeService";
import { groupShowtimes } from "../../utils/function";
import dayjs from 'dayjs';
function Step1({data, chooseShowtime, movie}) {
    const link = movie && movie.attachment && movie.attachment.file_path;
    const [showtimes, setShowtimes] = useState([])
    const today = dayjs();
    const [date, setDate] = useState('');
    const disabledDateStart = current => {
        return current && current < dayjs().startOf('day');
    }
    
    const handleFilterDate = (_, dateString) => {

        if (dateString) {
            const filterData = {
                movie_id: data.id,
                date: dateString
            }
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
        
        const filterData = {
            movie_id: data.id,
            date: dayjs().format("DD-MM-YYYY")
        }
        filterShowtimes(filterData)
            .then(result => {
                if (result.isSuccess){
                    setShowtimes(result.data.map(item => ({
                        ...item,
                        branch: item.room.branch.name
                    })))
                    
                }
            })
        
    }, [data.date, data.id])
    return (
        <Row gutter={12} className="step-1">
            <Col sm={8} xs={24}><img src={link || "/poster.jpg"} alt="pic" className="box-shadow"/></Col>
            
            <Col sm={16} xs={24} className="showtime">
                
                <div className="filter">

                    <DatePicker
                        defaultValue={today}
                        placeholder="Chọn ngày"
                        className="select-date"
                        onChange={handleFilterDate}
                        disabledDate={disabledDateStart}
                        format="DD-MM-YYYY"

                    />
                   

                </div>
                <div className="list-showtime border">
                    {
                        (showtimes && showtimes.length > 0)?
                            <div className="showtimes">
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