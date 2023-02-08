import {React, memo, useState, useEffect} from "react";
import { getAllMovies } from "../../services/GetMoviesService";
import MovieItem from "./MovieItem";
import { notification, Row, Col } from 'antd';


function AllMovie() {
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
        {
            name: 'Tom and Jerry',
            rating: '9.8',
            country: 'Mỹ',
            director: 'ABC',
            num_ticket: '12121',
        }
    ]
    const [data, setData] = useState(fakeData);
  
    useEffect(() =>{
        getAllMovies()
            .then(result => {
                if (result.isSuccess) setData(result.data);
                else notification.error({
                    message: 'Không thể tải được danh sách phim!',
                });
                
            })
    }, [])
    
    
    return (
        <div className="main-content movie-container">
            <div className="name-title">TẤT CẢ PHIM</div>
            <div className="movie-wrapper">
                <Row gutter={12}>
                    {
                        data.map((item, key) =>
                        <Col  lg={12} xs={24} key={key}>
                            <MovieItem 
                                name={item.name}
                                country={item.country}
                                duration={item.duration}
                                description={item.description}
                                id={item.id}
                                isSaved={item.isSaved}
                            />
                        </Col>
                        )   
                    }
                </Row>
            </div>
            <button 
                className="btn box-shadow show-more"
                // onClick={() => {
                //     if (data.length >= 8)
                //         setCountShow(data.length)
                // }}
            >
                Hiện thêm
            </button>
        </div>
    )
}

export default memo(AllMovie);