import {React, memo} from "react";
import { Link } from "react-router-dom";
import routeConstants from "../utils/routeConstants"
function Movie() {
    return (
        <Link to={routeConstants.MOVIEDETAIL_ROUTE} className="movie-item box-shadow">
            <div>
                <img src="/example.jpg" alt="movie"/>
                <div className="movie-info">
                    <h1>EIGHTY SIX</h1>
                    <div className="action">
                        <button>Quan tâm</button>
                        <button className="booking-button">Đặt vé</button>
                    </div>
                </div>
            </div>
        </Link>
        
    )
}

export default memo(Movie);