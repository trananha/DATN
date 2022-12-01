import {React, memo, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import routeConstants from "../utils/routeConstants";
import { getAllMovies } from "../services/GetAllMoviesService";
import { notification } from 'antd'

function MovieItem(props) {
    return (
        <Link to={routeConstants.MOVIEDETAIL_ROUTE} className="movie-item box-shadow">
            <div>
                <img src="/example.jpg" alt="movie"/>
                <div className="movie-info">
                    <h1>{props.name}</h1>
                    <div className="action">
                        <button>Quan tâm</button>
                        <button className="booking-button">Đặt vé</button>
                    </div>
                </div>
            </div>
        </Link>
    )
}

function Movie(props) {
    const fakeData= [
        {
            name: 'Tom and Jerry',
        },
        {
            name: 'Conan Movie 26',
        },
        {
            name: 'Despicable Me',
        },
        {
            name: 'Doraemon',
        },
    ]
    const [data, setData] = useState(fakeData);
    //const [countShow, setCountShow] = useState(8);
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
        <div>
            <div className="movie-wrapper">
                {
                    data.map((item, key) => 
                        <MovieItem 
                            key={key} 
                            name={item.name}
                        />
                    )   
                }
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

export default memo(Movie);