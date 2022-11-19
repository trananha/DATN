import {React, memo} from "react"
import { Tabs } from 'antd';
import Movie from "./Movie";

const items = [
    {
        label: `PHIM ĐANG CHIẾU`,
        key: '1',
        children: (
            <div className="movie-wrapper">
                <Movie/>
                <Movie/>
                <Movie/>
                <Movie/>
                <Movie/>
                <Movie/>
            </div>
        ),
    },
    {
        label: `PHIM SẮP CHIẾU`,
        key: '2',
        children: `Content of Tab Pane 2`,
    },
    {
        label: `ĐỀ XUẤT CHO BẠN`,
        key: '3',
        children: `Content of Tab Pane 3`,
    },

]

function HomeComponent() {
    return (
        <div className="main-content home-component">
            <Tabs 
                defaultActiveKey="1"
                className="movie-container"
                items={items}
            />
        </div>
    )
}
export default memo(HomeComponent);