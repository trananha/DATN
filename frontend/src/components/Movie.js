import {React, memo, useState, useEffect} from "react";
import { Link } from "react-router-dom";
import routeConstants from "../utils/routeConstants";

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
    const data = [
        'Eighty Six',
        'Tom and Jerry',
        'Detective Conan Movie 26',
        'Titanic', 
        'Detective Conan Movie 18',
        'Despicable Me',
        'Despicable Me',
        'Despicable Me',
        'Dragon Ball',
        'Healer'
    ]
    const [countShow, setCountShow] = useState(8);
    useEffect( () =>{
        async function fetchData(){
            fetch('')
                .then(response => response.json)
                .then (res => console.log(res));

        }
        fetchData();
    }, [])
    
    return (
        <div>
            <div className="movie-wrapper">
                {
                    data.slice(0, countShow).map((item, key) => 
                        <MovieItem 
                            key={key} 
                            name={item}
                        />
                    )
                }
                
            </div>
            <button 
                className="btn box-shadow show-more"
                onClick={() => setCountShow(data.length)}
            >Hiện thêm</button>
        </div>
    )
}

export default memo(Movie);