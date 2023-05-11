import React, {memo} from "react";
import {Carousel} from "antd"

function Slider() {
    return (
        <Carousel
            effect="scrollx"
            autoplay
        >
            <div className="slide border">
                <img src="/slide1.jpg" alt="pic"/>
            </div>
            <div className="slide border">
                <img src="/slide2.jpg" alt="pic"/>
            </div>
            <div className="slide border">
                <img src="/slide3.jpg" alt="pic"/>
            </div>
            
        </Carousel>
    )
}
export default memo(Slider);