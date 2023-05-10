import {React, memo, useContext} from "react";
import Slider from "./Slider";
import MovieCarousel from "./Movie/MovieCarousel";
import { UserContext } from "./UserProvider";

function HomeComp() {
    const {user} = useContext(UserContext)
    return (
        <div className="main-content home">
            <Slider/>
            {
                user && user.token?
                <MovieCarousel
                    type="Dành cho bạn"
                />: <></>
               

            }
            <MovieCarousel
                type="Xu hướng"
            />
            <MovieCarousel
                type="Được xếp hạng cao nhất"
            />
           
        </div>
    )
}
export default memo(HomeComp);