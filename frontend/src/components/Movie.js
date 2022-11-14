import {React, memo} from "react";

function Movie() {
    return (
        <div className="movie-item">
            <img src="/example.jpg" alt="movie"/>
            <div className="movie-info">
                <h1>EIGHTY SIX</h1>
                <h4>Ngày công chiếu: 22/10/2022</h4>
                <div className="action">
                    <button>Quan tâm</button>
                    <button className="booking-button">Đặt vé</button>
                </div>
            </div>
        </div>
    )
}

export default memo(Movie);