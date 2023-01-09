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
    const token = JSON.parse(localStorage.getItem("token"));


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
        if (token) {
            save(id)
                .then(result => {
                    if (result.isSuccess) setMovie(result.data);
                });
        }
        else notification.warning({
            message: 'Vui lòng đăng nhập để lưu phim',
        })
    }
    const handleHide = () => {
        if (token) {
            if (movie.hidden) {
                hide(id)
                    .then(result => {
                        if (result.isSuccess) setMovie(result.data)
                        else notification.error({
                            message: 'Bỏ ẩn phim thất bại'
                        })
                    })
            }
            else setHideModalVisible(true)
        }
        else notification.warning({
            message: 'Vui lòng đăng nhập để ẩn phim',
        })
    }

    const handleRate = () => {
        if (token) setIsRateModalVisible(true);
        else notification.warning({
            message: 'Vui lòng đăng nhập để đánh giá',
        })

    }

    useEffect(() => {
        getDetailMovie(id)
            .then(result => {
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
                
                <div className="desc box-shadow">
                    <div className="title">
                        <span>{movie.name || "No data"}</span>
                        <div>
                            <button className="btn">ĐẶT VÉ</button>
                            <button 
                                className="btn rate-btn"
                                onClick={handleRate}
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
                    <div className="sub-info">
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

                    
                </div>
            </div>
            <ShowtimeMovie/>
            <CommentComp id={id}/>

        </div>
    )
}

export default memo(MovieDetailComp);