import React, {memo, useContext, useEffect, useState} from "react"
import {Row, Col, Select, Menu} from "antd";
import tags from "../../utils/tags";
import { useLocation } from "react-router-dom";
import { getMoviesByTag } from "../../services/MoviesService";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../UserProvider";
import routeConstants from "../../utils/routeConstants";
function GenreComp() {
    const tagURL = useLocation().search;
    const tag = new URLSearchParams(tagURL).get("tag");
    const [movies, setMovies] = useState([]);
    const {user} = useContext(UserContext);
    const navigate = useNavigate();

    const getMovies = (data) => {
        getMoviesByTag(data, user.token)
        .then(result => {
            if (result.isSuccess) setMovies(result.data)
        })
    }

    useEffect(() => {
        const data = tag? tag: tags[0];
        getMovies(data)
    }, [])

    return (
        <div className="main-content genre">
            <div className="name-title">
                Thể loại
            </div>
            
            <Row gutter={12}>
                <Col sm={6} xs={24}>
                    <Select
                        defaultValue={tag? tag: tags[0]}
                        className="select"
                        size="large"
                        onChange={value => getMovies(value)}
                        options={tags.map((item) => ({
                            value: item,
                            label: item
                        }))}
                    />
                   
                </Col>
                <Col sm={18} xs={24} className="list-movies">
                    {
                        movies && movies.map((item, index) => (
                            <div className="movie-item border" key={index}>
                                <img src={(item.attachment && item.attachment.file_path) || "/poster.jpg" } alt="poster"/>
                                <div className="info">
                                    <div
                                        onClick={() => navigate(routeConstants.MOVIEDETAIL_ROUTE + "?id=" + item.id, {replace: false})} 
                                        className="title"
                                    >
                                        {item.name || ""}
                                    </div>
                                    <div className="country">{item.country || ""}</div>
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