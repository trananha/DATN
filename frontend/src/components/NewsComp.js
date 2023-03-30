import React, {memo, useEffect, useState} from "react";
import {Row, Col} from 'antd';
import { getNews } from "../services/NewsService";
function NewsComp() {
    const [data, setData] = useState([]);
    useEffect(() => {
        getNews()
            .then(result => {
                if (result.isSuccess) setData(result.data)
            })
    }, [])
    return (
        <div className="main-content news">
            <Row gutter={12}>
                <Col lg={16} md={24} className="list-news">
                    <div className="name-title">Tin tức</div>
                    <div className="list-news">
                    {
                        data.map((item, index) => 
                        <Row gutter={6} className="news-item" key={index}>
                            <Col md={8} sm={24}> 
                                <img src="/background.jpg"/>
                            </Col>
                            <Col md={16} sm={24} className="info">
                                <div className="main-info">
                                    <div className="title">{item.title || ""}</div>
                                    <div className="sub-info">
                                        <span className="date">{item.date || ""}</span>
                                        <span>{item.author || ""}</span>
                                    </div>
                                    <div className="sub-title">{item.content || ""}</div>
                                
                                </div>
                                <div className="source-link">Xem bài viết gốc</div>
                            </Col>
                        </Row>
                        
                        )
                    }

                    </div>
                </Col>
                <Col lg={8} md={24} className="newest">
                    <div className="name-title">Mới nhất</div>      
                    <div className="list-newest border">
                        {data && data.slice(0, 4).map((item, index) => (
                            <div className="news-item" key={index}>
                                <div className="title">{item.title || ""}</div>
                                <div className="sub-info">
                                    <span className="date">{item.date || ""}</span>
                                    <span>{item.author || ""}</span>
                                </div>
                                <hr/>
                            </div>
                        ))}
                    </div>         
                </Col>
            </Row>

        </div>
    )
}
export default memo(NewsComp)
