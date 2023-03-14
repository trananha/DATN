import {React, memo, useState, useEffect} from "react";
import {Row, Col, Select, Button, DatePicker } from "antd"
import { getInfo, getAllBranchs } from "../services/BranchService";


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
    const [branchs, setBranchs] = useState([]);
    const [branch, setBranch] = useState({});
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
    ]
    const fakeBranchs = [
        {
            value: '1',
            label: 'Chi nhánh 1',
        }
    ]
    const handleChangeBranch = (value) => {
        console.log(value)
        getInfo({id: value})
            .then(result => {
                if (result.isSuccess) setBranch(result.data)
            })
    }

    useEffect(() => {
        getAllBranchs()
            .then(result => {
                console.log(result);
                if (result.isSuccess) {
                    setBranchs(result.data);
                    if (branchs.length >= 1) handleChangeBranch(branchs[1].id)
                };
            })
    }, [])

    return (
        <div className="main-content branches">
            <div className="name-title">
                <span>Rạp chiếu</span>
                <Select
                    style={{ minWidth: 160 }}
                    options={branchs.map((item) => ({
                        value: item.id,
                        label: item.name
                    }))}
                    onChange={handleChangeBranch}
                />    
            </div>
            <div className="branch-item">
                <div className="name-branch">{branch.name || ""}</div>
                <div className="info">
                    <img src="/background.jpg" alt="branch"/>
                    <div className="description">
                        <div className="address">

                            <div>Địa chỉ: <span>{branch.address || ""}</span></div>
                            <div>Số điện thoại: <span>{branch.phone_number || ""}</span></div>
                        </div>
                      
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