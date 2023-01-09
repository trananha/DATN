import {React, memo, useState, useEffect, useContext} from "react";
import { getRecommendMovies } from "../../services/GetMoviesService";
import MovieItem from "./MovieItem";
import { notification, Row, Col } from 'antd';
import { UserContext } from "../UserProvider";


function AllMovie() {
    const {user} = useContext(UserContext);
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
  
    useEffect(() => {
        if (user.auth) {
            getRecommendMovies()
                .then(result => {
                    if (result.isSuccess) setData(result.data);
                    else notification.error({
                        message: 'Không thể tải được danh sách phim!',
                    });
                    
                })
        }

    }, [])
    
    
    return (
        <div>
            <div className="movie-wrapper">
                <Row>
                    { user.auth?
                        data.map((item, key) =>
                        <Col xl={6} lg={8} sm={12} sx={24} key={key}>
                            <MovieItem 
                                name={item.name}
                                country={item.country}
                                director={item.director}
                                id={item.id}
                                isSaved={item.isSaved}
                            />
                        </Col>
                        )  
                        : "Vui lòng đăng nhập!" 
                    }
                </Row>
            </div>
        </div>
    )
}

export default memo(AllMovie);