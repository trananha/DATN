import {React, memo, useState, useEffect} from "react";
import { getAllMovies } from "../../services/GetMoviesService";
import MovieItem from "./MovieItem";
import { notification, Row, Col, Input } from 'antd';
const {Search} = Input

function AllMovie({type}) {
    const fakeData= [
        {
            name: 'Tom and Jerry',
            rating: '9.8',
            country: 'Mỹ',
            director: 'ABC',
            num_ticket: '12121',
        },
        {
            name: 'Tom and Jerry',
            rating: '9.8',
            country: 'Mỹ',
            director: 'ABC',
            num_ticket: '12121',
        },
        {
            name: 'Tom and Jerry',
            rating: '9.8',
            country: 'Mỹ',
            director: 'ABC',
            num_ticket: '12121',
        },
        {
            name: 'Tom and Jerry',
            rating: '9.8',
            country: 'Mỹ',
            director: 'ABC',
            num_ticket: '12121',
        },
    ]
    const [data, setData] = useState(fakeData);
    const [keyword, setKeyword] = useState('');



    const handleGetMovies = () => {
        getAllMovies()
        .then(result => {
            if (result.isSuccess) {
                setData(result.data);
            }
            else notification.error({
                message: 'Không thể tải được danh sách phim!',
            });
        })
    }
    useEffect(() =>{
        handleGetMovies();
    }, [])

    return (
        <div className="main-content movie-container">
            <div className="name-title ">
                <span>
                    {
                        type === "publish"? 'PHIM ĐANG CHIẾU': 'PHIM SẮP CHIẾU'
                    }
                </span>
                <Search
                        placeholder="Nhập tên phim..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
                    />
            </div>
            <Row 
                gutter={20} 
                className="movie-wrapper"
            >
                {   
                
                    data.filter(item => item.name.includes(keyword)).map((item, key) =>
                    <Col xl={6} lg={8} sm={12} xs={24} key={key}>
                        <MovieItem 
                            name={item.name}
                            type={type}
                            id={item.id}
                            duration= {item.duration}
                            isSaved={item.isSaved}
                        />
                    </Col>
                    )   
                }
            </Row>
        </div>
    )
}
export default memo(AllMovie);