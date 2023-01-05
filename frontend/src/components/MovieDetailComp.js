import {React, memo, useState, useCallback, useEffect} from "react";
import RateModal from "./Modal/Rate";
import HideModal from "./Modal/Hide";
import { useLocation } from "react-router-dom";
import { getDetailMovie } from "../services/GetMoviesService";
import { notification } from "antd";
import { save, hide } from "../services/ActionMovieService";
import CommentComp from "./Comment";
import ShowtimeMovie from "./Showtimes/ShowtimeMovie";

const fakeTags = [
    'Hành động',
    'Mecha',
    'Viễn tưởng',
    'Tình cảm',
    'Hoạt hình',
    'Anime',
    'Chiến tranh',
]

function MovieDetailComp() {
    const [movie, setMovie] = useState({});
    const movieID = useLocation().search;
    const id = new URLSearchParams(movieID).get("id");

    const [isRateModalVisible, setIsRateModalVisible] = useState(false);
    const handleRateClose = useCallback(() => {
        setIsRateModalVisible(false);
    }, [])

    const [isHideModalVisible, setHideModalVisible] = useState(false);
    const handleHideClose = useCallback(() => {
        setHideModalVisible(false);
    }, [])


    const handleSave = () => {
        save(id)
            .then(result => {
                console.log(result)
                setMovie(result.data);
                //console.log(movie);
            });
    }
    const handleHide = () => {
        if (movie.hidden) {
            hide(id)
                .then(result => {
                    setMovie(result.data)
                    console.log(movie)
                })
        }
        else setHideModalVisible(true)
    }


    useEffect(() => {
        getDetailMovie(id)
            .then(result => {
                console.log(result)
                if (result.isSuccess) setMovie(result.data);
                else notification.error({
                    message: 'Lấy thông tin phim thất bại'
                })
            })
    }, [id])
    return (
        <div className="main-content movie-detail">
            <div className="main-info">
                <div className="poster">
                    <img src="/poster.jpg" alt="pic" className="box-shadow"/>
                    <div className="action">
                        <button 
                            className="btn box-shadow"
                            onClick={handleSave}
                        >
                            {movie.saved? "Đã quan tâm" : "Quan tâm"}
                        </button>
                        <button 
                            className="hide-movie btn box-shadow"
                            onClick={handleHide}
                        >
                            {movie.hidden? "Đã ẩn phim" : "Ẩn phim"}
                        </button>
                        <HideModal
                            onClose={handleHideClose}
                            isModalVisible={isHideModalVisible}
                            id={id}
                            setMovie={setMovie}
                        />
                    </div>
                </div>
                
                <div className="desc">
                    <div className="title box-shadow">
                        <span>{movie.name || "No data"}</span>
                        <div>
                            <button className="btn">ĐẶT VÉ</button>
                            <button 
                                className="btn rate-btn"
                                onClick={() => setIsRateModalVisible(true)}
                            >
                                ĐÁNH GIÁ
                            </button>
                        </div>
                        
                        <RateModal
                            onClose={handleRateClose}
                            isModalVisible={isRateModalVisible}
                            id={id}
                        />

                        
                    </div>
                    <div className="sub-info box-shadow">
                        <div className="detail">
                            <h1>Thông tin chung</h1>
                            <div className="desc-item">
                                Ngày công chiếu: <span className="value">{movie.publish_date || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                Quốc gia: <span className="value">{movie.country || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                Hình thức: <span className="value">Lồng tiếng, Thuyết minh, Phụ đề</span>
                            </div>
                            <div className="desc-item">
                                Hãng sản suất: <span className="value">{movie.studio || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                Đánh giá: <span className="value">{movie.rating || "No data"} / 10 ({movie.num_rating || "No data"})</span>
                            </div>
                            <div className="desc-item">
                                Diễn viên: <span className="value">Vladilena Milize, Shinei Nouzen, Anju Emma</span>
                            </div>
                            <div className="desc-item">
                                Đạo diễn: <span className="value">{movie.director || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                Thời lượng: <span className="value">{movie.duration || "No data"}</span>
                            </div>
                        </div>
                        <div className="story">
                            <h1>Nội dung phim</h1>
                            {movie.description || "No data"}
                        </div>
                    </div>
                    <div className="tags">
                        {
                            fakeTags.map((item, key) => <button key={key}>{item}</button>)
                        }
                    </div>
                    <div className="action-2">
                        <div className="booking-number box-shadow">
                            12 242 người đã đặt vé
                        </div>
                        

                    </div>
                    
                </div>
            </div>
            <ShowtimeMovie/>
            <CommentComp/>

        </div>
    )
}

export default memo(MovieDetailComp);