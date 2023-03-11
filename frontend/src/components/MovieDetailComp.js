import {React, memo, useState, useCallback, useEffect} from "react";
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css";
import RateModal from "./Modal/Rate";
import HideModal from "./Modal/Hide";
import { useLocation } from "react-router-dom";
import { getDetailMovie } from "../services/MoviesService";
import { notification, Tag, Tooltip,Button, Rate, Row, Col, Divider } from "antd";
import { save, hide } from "../services/ActionMovieService";
import { useNavigate } from "react-router-dom";
import routeConstants from "../utils/routeConstants";
import MovieItem from "./Movie/MovieItem";
import { HeartFilled, HeartOutlined, EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons";

function MovieDetailComp() {
    const token = JSON.parse(localStorage.getItem("token"));
    const navigate = useNavigate();




    const responsive = {
        lg: {
            breakpoint: {max: 3000, min: 1024 },
            items: 4
        },
        md: {
            breakpoint: { max: 1024, min: 768 },
            items: 3
        },
        sm: {
            breakpoint: { max: 768, min: 576 },
            items: 2
        },
        xs: {
            breakpoint: { max: 576, min: 380 },
            items: 2
        },
        min: {
            breakpoint: {max: 380, min: 0},
            items: 1
        }

       
      };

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
    ]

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

    const handleBookTicket = () => {
        if (token) {
            navigate(routeConstants.BOOKTICKET_ROUTE+ `?id=${id}`, {replace: false})
        }
        else notification.warning({
            message: 'Vui lòng đăng nhập để đặt vé',
        })
        
    }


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

    const getDetail = useCallback((id) => {
        getDetailMovie(id)
        .then(result => {
            if (result.isSuccess) {
                console.log(result.data);
                setMovie(result.data);
            }
            else notification.error({
                message: 'Lấy thông tin phim thất bại'
            })
        })
    }, [])

    useEffect(() => {
        getDetail(id);
    }, [id, getDetail])
    return (
        <div className="main-content movie-detail">
            <Row gutter={24} className="main-info">
                <Col 
                    lg={10}
                    xl={8}
                    sm={12} 
                    xs={24}
                    className="poster">
                    <img src="/poster.jpg" alt="pic" className="box-shadow"/>
                    <div className="action">
                        <Tooltip title="Lưu phim vào danh sách quan tâm">
                            <div 
                                onClick={handleSave}
                            >
                                {movie.saved? <HeartFilled/> : <HeartOutlined/>}
                            </div>

                        </Tooltip>
                        <Tooltip title="Ẩn phim">
                            <div 
                                className="hide-movie"
                                onClick={handleHide}
                            >
                                {movie.hidden? <EyeInvisibleOutlined/> : <EyeOutlined/>}
                            </div>

                        </Tooltip>
                        <HideModal
                            onClose={handleHideClose}
                            isModalVisible={isHideModalVisible}
                            id={id}
                            setMovie={setMovie}
                        />
                    </div>
                </Col>
                
                <Col
                    style={{padding: 24}} 
                    lg={14}
                    xl={16} 
                    sm={12}
                    xs={24}
                    className="desc border">
                    
                    <div className="detail">
                        <div className="title">{movie.name || "No data"}</div>
                            <div className="desc-item">
                                Ngày công chiếu: <span className="value">{movie.publish_date || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                Quốc gia: <span className="value">{movie.country || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                Đánh giá:   
                                {
                                    movie.rating? <>
                                        <Rate
                                            disabled
                                            count={10}
                                            value={Math.round(movie.rating)}
                                        /> ({movie.num_rating} lượt đánh giá)
                                    </>
                                    :   <>
                                        <Rate
                                            disabled
                                            count={10}
                                            defaultValue={0}
                                        /> (Chưa có lượt đánh giá)
                                    </>
                                }   
                            </div>
                            {/* <div className="desc-item">
                                Hình thức: <span className="value">Lồng tiếng, Thuyết minh, Phụ đề</span>
                            </div> */}
                            <div className="desc-item">
                                Hãng sản suất: <span className="value">{movie.studio || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                <span className="tags">Tags:</span>  
                                { movie.tags?
                                    movie.tags.map((item, key) => <Tag color='#eaaf19' key={key}>{item.tag.name.toUpperCase()}</Tag>)
                                    : <></>
                                }
                            </div>
                            <div className="desc-item">
                                Diễn viên: <span className="value">Vladilena Milize, Shinei Nouzen, Anju Emma</span>
                            </div>
                            <div className="desc-item">
                                Đạo diễn: <span className="value">{movie.director || "No data"}</span>
                            </div>
                            <div className="desc-item">
                                Thời lượng: <span className="value">{movie.duration || "No data"} phút</span>
                            </div>
                            {(movie.user_rating && movie.user_rating > 0)? 
                                <div className="desc-item">
                                    Điểm đánh giá của bạn: <span className="value">{movie.user_rating || "No data"}</span>
                                </div>
                            : <></>
                            }
                            <div className="desc-item">
                                <div>Nội dung:</div>
                                <span className="value story">{movie.description || "No data"}</span>
                            </div>
                    </div>
                    <div className="action-btn">
                        <Button 
                            onClick={handleBookTicket}
                            type="primary">ĐẶT VÉ</Button>
                        <Button 
                            type="secondary"
                            className="rate-btn"
                            onClick={handleRate}
                        >
                            ĐÁNH GIÁ
                        </Button>
                    </div>
                        
                        <RateModal
                            onClose={handleRateClose}
                            isModalVisible={isRateModalVisible}
                            id={id}
                            getDetail={getDetail}
                        />
                    

                    
                </Col>
            </Row>
            <div className="trend">
                <Divider>PHIM TƯƠNG TỰ</Divider>
                <Carousel
                    responsive={responsive}
                >
                    {
                        fakeData.map((item, key) =>
                            <MovieItem 
                                key={key}
                                name={item.name}
                                type={"publish"}
                                id={item.id}
                                duration= {item.duration}
                                isSaved={item.isSaved}
                            />
                        )   
                    }
                </Carousel>
            </div>
            


        </div>
    )
}

export default memo(MovieDetailComp);