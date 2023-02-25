import {React, memo} from "react"
import { Carousel, Button, Row, Col } from 'antd';
import MovieItem from "./Movie/MovieItem"

function HomeComp() {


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
    ]

    return (
        <div className="main-content home">
            <Carousel
                effect="scrollx"
                autoplay
            >
                <div className="slide border">
                    <img src="/slide1.jpg"/>
                </div>
                <div className="slide border">
                    <img src="/slide2.jpg"/>
                </div>
                <div className="slide border">
                    <img src="/slide3.jpg"/>
                </div>
              
            </Carousel>
            <div className="trend">
                <div className="name-title">Xu hướng</div>
                <Row 
                    gutter={28} 
                    className="movie-wrapper"
                >
                    {
                        fakeData.map((item, key) =>
                        <Col xl={6} lg={8} sm={12} xs={24} key={key}>
                            <MovieItem 
                                name={item.name}
                                type={"publish"}
                                id={item.id}
                                duration= {item.duration}
                                isSaved={item.isSaved}
                            />
                        </Col>
                        )   
                    }
                </Row>
                <Button type="primary" className="show-more">Xem thêm</Button>
            </div>
            <div className="recommend">
                <div className="name-title">Dành cho bạn</div>
                <Row 
                    gutter={28} 
                    className="movie-wrapper"
                >
                    {
                        fakeData.map((item, key) =>
                        <Col xl={6} lg={8} sm={12} xs={24} key={key}>
                            <MovieItem 
                                name={item.name}
                                type={"publish"}
                                id={item.id}
                                duration= {item.duration}
                                isSaved={item.isSaved}
                            />
                        </Col>
                        )   
                    }
                </Row>
            </div>
        </div>
    )
}
export default memo(HomeComp);