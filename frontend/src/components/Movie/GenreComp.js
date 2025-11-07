import React, {memo, useCallback, useContext, useEffect, useState} from "react"
import {Row, Col, Menu, notification} from "antd";
import {HeartFilled, HeartOutlined, VideoCameraOutlined } from "@ant-design/icons";
import tags from "../../utils/tags";
import { useLocation } from "react-router-dom";
import { getMoviesByTag } from "../../services/MoviesService";
import { save } from "../../services/ActionMovieService";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserProvider";
import routeConstants from "../../utils/routeConstants";
function GenreComp() {
    const tagURL = useLocation().search;
    const tag = new URLSearchParams(tagURL).get("tag");
    const [movies, setMovies] = useState([

        {
            name: 'Tom & Jerry',
            country: 'Mỹ',
            duration: 120,
            description: 'abc'
        },
        {
            name: 'Tom & Jerry',
            country: 'Mỹ',
            duration: 120,
            description: 'abc'
        },
        {
            name: 'Tom & Jerry',
            country: 'Mỹ',
            duration: 120,
            description: 'abc'
        },
        {
            name: 'Tom & Jerry',
            country: 'Mỹ',
            duration: 120,
            description: 'abc'
        },
        {
            name: 'Tom & Jerry',
            country: 'Mỹ',
            duration: 120,
            description: 'abc'
        },
        {
            name: 'Tom & Jerry',
            country: 'Mỹ',
            duration: 120,
            description: 'abc'
        },
    ]);
    const {user} = useContext(UserContext);
    const navigate = useNavigate();

    const getMovies = useCallback((data) => {
        getMoviesByTag(data, user.token)
        .then(result => {
            if (result.isSuccess) setMovies(result.data)
        })
    }, [user.token])
    const handleSave = (id) => {
        if (user.token) {
            save(id)
                .then(result => {
                    if (result.isSuccess) getMovies();
                });
        }
        else notification.warning({
            message: 'Vui lòng đăng nhập để lưu phim',
        })
    }

    useEffect(() => {
        const data = tag? tag: tags[0];
        getMovies(data)
    }, [tag, getMovies])
    return (
        <div className="main-content genre">
            <div className="name-title">
                Thể loại: {tag || ""}
            </div>
            
            <Row gutter={12}>
                <Col sm={6} xs={24}>
                    <Menu
                        className="menu-genre"
                        style={{marginBottom: 12}}
                        theme="dark"
                        items={
                            tags.map((item) => ({
                                label: item && item.toUpperCase(),
                                key: item,
                                icon: <VideoCameraOutlined/>
                            }))
                        }
                        onClick={value => navigate("/genre?tag=" + value.key, {replace: false})}
                    />
                   
                </Col>
                <Col sm={18} xs={24} className="list-movies">
                    {
                        movies && movies.map((item, index) => (
                            <div className="movie-item border" key={index}>
                                <img src={(item.attachment && item.attachment.file_path) || "/poster.jpg" } alt="poster"/>
                                <div className="info">
                                    <div className="header">

                                        <div
                                            onClick={() => navigate(routeConstants.MOVIEDETAIL_ROUTE + "?id=" + item.id, {replace: false})} 
                                            className="title"
                                        >
                                            {item.name || ""}
                                        </div>
                                        <span onClick={() => handleSave(item.id)}>{item.saved? <HeartFilled style={{color: '#eaaf19'}}/> : <HeartOutlined/>}</span>
                                    </div>
                                    <div className="country">{item.country || ""} - {item.duration || 0} phút</div>
                                    <div className="description">{item.description || ""}</div>
                                </div>
                            </div>
                        ))
                    }
                </Col>
                
            </Row>
        </div>
    )
}
export default memo(GenreComp)