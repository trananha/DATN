import {React, memo} from "react"
import { Tabs } from 'antd';
import AllMovie from "./Movie/AllMovies";
import RecommendMovies from "./Movie/RecommendMovies";



const items = [
    {
        label: `TẤT CẢ PHIM`,
        key: '1',
        children: <AllMovie/>,
    },
    // {
    //     label: `PHIM SẮP CHIẾU`,
    //     key: '2',
    //     children: `Content of Tab Pane 2`,
    // },
    {
        label: `ĐỀ XUẤT CHO BẠN`,
        key: '3',
        children: <RecommendMovies/>,
    },

]

function MoviesComp() {
    return (
        <div className="main-content movie-container">
            <div className="name-title">TẤT CẢ PHIM</div>
            <AllMovie/>
        </div>
    )
}
export default memo(MoviesComp);