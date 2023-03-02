import {React, memo} from "react";
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css";
import { Row, Col } from 'antd';
import MovieItem from "./Movie/MovieItem";
import Slider from "./Slider";

function HomeComp() {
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

    return (
        <div className="main-content home">
            <Slider/>
            <div className="trend">
                <div className="name-title">Xu hướng</div>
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
            <div className="recommend">
                <div className="name-title">Dành cho bạn</div>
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
export default memo(HomeComp);