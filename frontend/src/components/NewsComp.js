import React, {memo} from "react";
import {Row, Col, Divider, List} from 'antd'
function NewsComp() {
    const data = [
        {
            title: 'Norman Steinberg, ‘Blazing Saddles’ Screenwriter, Dies at 83',
            date: '22-03-2023',
            sub_title: 'Netflix’s “Bridgerton” prequel series “Queen Charlotte: A Bridgerton Story” centers on a young Charlotte (India Amarteifio) being wed to King George III (Corey Mylchreest) and causing a stir in society.',
            author: 'Samantha Bergeson'
        },
        {
            title: 'Norman Steinberg, ‘Blazing Saddles’ Screenwriter, Dies at 83',
            date: '22-03-2023',
            sub_title: 'Netflix’s “Bridgerton” prequel series “Queen Charlotte: A Bridgerton Story” centers on a young Charlotte (India Amarteifio) being wed to King George III (Corey Mylchreest) and causing a stir in society.',
            author: 'Samantha Bergeson'
        },
        {
            title: 'Norman Steinberg, ‘Blazing Saddles’ Screenwriter, Dies at 83',
            date: '22-03-2023',
            sub_title: 'Netflix’s “Bridgerton” prequel series “Queen Charlotte: A Bridgerton Story” centers on a young Charlotte (India Amarteifio) being wed to King George III (Corey Mylchreest) and causing a stir in society.',
            author: 'Samantha Bergeson'
        },
      ];
    return (
        <div className="main-content news">
            <Row gutter={12}>
                <Col lg={16} md={24} className="list-news">
                    <div className="name-title">TIN TỨC</div>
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
                                    <div className="sub-title">{item.sub_title || ""}</div>
                                
                                </div>
                                <div className="source-link">Xem bài viết gốc</div>
                            </Col>
                        </Row>
                        
                        )
                    }

                    </div>
                </Col>
                <Col lg={8} md={24} className="newest">
                    <div className="name-title">MỚI NHẤT</div>      
                    <div className="list-newest border">
                        {data.map((item, index) => (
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
