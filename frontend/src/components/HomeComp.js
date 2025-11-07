import {React, memo, useContext} from "react";
import MovieItem from "./Movie/MovieItem";
import Slider from "./Slider";
import MovieCarousel from "./Movie/MovieCarousel";
import { UserContext } from "./UserProvider";

function HomeComp() {
    const {user} = useContext(UserContext)
   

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