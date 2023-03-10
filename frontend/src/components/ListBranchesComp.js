import {React, memo} from "react";
import {Menu, Row, Col, Select, Button, DatePicker } from "antd"



function MovieItem({movie}) {
    console.log(movie)
    return (
        <Row className="movie-item border">
            <Col md={6} sm={12} xs={24}>
                <img src="/poster.jpg" alt="movie-poster"/>
            </Col>
            <Col md={18} sm={12} xs={24} className="list-times">
                <h1>{movie.name || "No data"}</h1>
                {
                    <ul className="time">
                        {movie.times.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                }
            </Col>
        </Row>
    )
}

function ListBranchesComp() {
    const fakeData = [
        {
            name: 'Conan Movie 6',
            times: [
                '09:30',
                '12:00',
                '14:30',
                '17:00',
                '19:30',
                '22:00',
            ]
        },
        {
            name: 'Conan Movie 6',
            times: [
                '09:30',
                '12:00',
                '14:30',
                '17:00',
                '19:30',
                '22:00',
            ]
        },
    ]
    const fakeBranchs = [
        {
            value: '1',
            label: 'Chi nhánh 1',
        }
    ]
    return (
        <div className="main-content branches">
            <div className="name-title">
                <span>Rạp chiếu</span>
                <Select
                    defaultValue="1"
                    style={{ minWidth: 160 }}
                    options={fakeBranchs}
                />    
            </div>
            <div className="branch-item">
                <div className="name-branch">Chi nhánh 1</div>
                <div className="info">
                    <img src="/background.jpg" alt="branch"/>
                    <div className="description">
                        <div className="address">

                            <div>Địa chỉ: <span>1/1 Trường Chinh, Quận Tân Phú, TP Hồ Chí Minh</span></div>
                            <div>Số điện thoại: <span>0123456777</span></div>
                        </div>
                        <Button
                            type="primary"
                        >Xem bản đồ</Button>
                    </div>
                </div>
            </div>
            <div className="name-title">
                    <span>Lịch chiếu</span>
                    <div>
                        <Button type="primary">Áp dụng</Button>
                        <DatePicker
                            allowClear={false}
                        />
                    </div>
                </div>
            <div className="showtimes">
                {
                    fakeData.map((item, index) => <MovieItem key={index} movie={item}/>)
                }
            </div>
        </div>
    )
}
export default memo(ListBranchesComp)