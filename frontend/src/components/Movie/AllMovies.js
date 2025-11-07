import {React, memo, useState, useEffect} from "react";
import { getPublishedMovies, getUpComingMovies } from "../../services/MoviesService";
import MovieItem from "./MovieItem";
import {  Row, Col, Input } from 'antd';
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
    ]
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');



    const handleGetMovies = () => {
        if (type === "publish") {
            getPublishedMovies()
                .then(result => {
                    console.log(result)
                    if (result.isSuccess) {
                        setData(result.data);
                    }
                })
        } else {
            getUpComingMovies()
                .then(result => {
                    console.log(result)
                    if (result.isSuccess) {
                        setData(result.data);
                    }
                })
        }
    }
    useEffect(() =>{
        handleGetMovies();
    }, [])
    console.log(keyword)

    return (
        <div className="main-content movie-container">
            <div className="name-title ">
                <span>
                    {
                        type === "publish"? 'Phim đang chiếu': 'Phim sắp chiếu'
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
                className="movie-wrapper"
            >
                {   
                
                    data.filter(item => item.name.includes(keyword)).map((item, key) =>
                    <Col xl={6} lg={8} md={8} sm={12} xs={12} key={key}>
                        <MovieItem 
                            movie={item}
                            getMovies={handleGetMovies}
                            type={type}
                        />
                    </Col>
                    )   
                }
            </Row>
        </div>
    )
}
export default memo(AllMovie);