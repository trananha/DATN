import {React, memo, useState, useEffect, useCallback} from "react";
import { getPublishedMovies} from "../../services/MoviesService";
import MovieItem from "./MovieItem";
import {  Row, Col, Input } from 'antd';
const {Search} = Input

function AllMovie({type}) {
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');



    const handleGetMovies = useCallback(() => {
        const is_published = (type==="publish")? "true": "false"
        getPublishedMovies(is_published)
        .then(result => {
            if (result.isSuccess) {
                setData(result.data);
            }
        })
    }, [type])
    useEffect(() =>{
        handleGetMovies();
    }, [handleGetMovies])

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