import {React, memo, useState, useEffect} from "react";
import { NavLink } from "react-router-dom";
import routeConstants from "../utils/routeConstants";
import { getAllMovies } from "../services/GetMoviesService";
import { notification } from 'antd';
import {save } from "../services/ActionMovieService";

function MovieItem(props) {
    const handleSave = () => {
        save(props.id)
            .then(notification.success({
                message: 'Lưu phim thành công!',
            }))
    }

    return (
        <NavLink 
            to={routeConstants.MOVIEDETAIL_ROUTE + `?id=${props.id}`} 
            className="movie-item box-shadow"
        >
            <div>
                <img src="/example.jpg" alt="movie"/>
                <div className="movie-info">
                    <h1>{props.name}</h1>
                    <div className="action">
                        <button 
                            className="btn"
                            onClick={handleSave}
                        >
                            {props.saved? "Đã quan tâm" : "Quan tâm"}
                        </button>
                        <button 
                            className="booking-button btn"
                        >
                            Đặt vé
                        </button>
                    </div>
                </div>
            </div>
        </NavLink>
    )
}

function Movie(props) {
    const fakeData= [
        {
            name: 'Tom and Jerry',
        }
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
                        id={item.id}
                        isSaved={item.isSaved}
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