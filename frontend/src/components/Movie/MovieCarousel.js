import React, {memo, useContext, useEffect, useState} from "react"
import { getMoviesSimilar } from "../../services/MoviesService";
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css";
import { Divider } from "antd";
import MovieItem from "./MovieItem";
import { UserContext } from "../UserProvider";

function MovieCarousel({type, id}) {
    const {user} = useContext(UserContext);
    const [movies, setMovies] = useState([]);
    if (type === "Phim tương tự") {
        getMoviesSimilar(id, user.token)
            .then(result => {
                if (result.isSuccess) setMovies(result.data)
            })
    }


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


    return (
        <div className="movie-carousel">
            <div className="name-title">{type}</div>
            <Carousel
                responsive={responsive}
            >
                {
                    movies && movies.map((item, key) =>
                        <MovieItem 
                            movie={item}
                            key={key}
                        />
                    )   
                }
            </Carousel>

        </div>
    )
}
export default memo(MovieCarousel)