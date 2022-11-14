import {React, memo} from "react"
import { Tabs } from 'antd';
import Movie from "./Movie";

function HomeComponent() {
    return (
        <div className="main-content home-component">
            <Tabs 
                defaultActiveKey="1"
                className="movie-container"
            >
                <Tabs.TabPane 
                    tab="PHIM ĐANG CHIẾU" 
                    key="1"
                    className="tabmovie"
                >
                    <div className="movie-wrapper">
                        <Movie/>
                        <Movie/>
                        <Movie/>
                        <Movie/>

                    </div>
                </Tabs.TabPane>

                <Tabs.TabPane tab="PHIM SẮP CHIẾU" key="2">
                </Tabs.TabPane>


                <Tabs.TabPane tab="ĐỀ XUẤT CHO BẠN" key="3">
                Content of Tab Pane 3
                </Tabs.TabPane>
            </Tabs>
        </div>
    )
}
export default memo(HomeComponent);