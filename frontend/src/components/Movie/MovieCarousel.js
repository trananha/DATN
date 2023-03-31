import React, {memo, useContext, useEffect, useState} from "react"
import { getMoviesSimilar, getRecommendMovies, getSortedMovies } from "../../services/MoviesService";
import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css";
import MovieItem from "./MovieItem";
import { UserContext } from "../UserProvider";
import MovieItem2 from "./MovieItem2";

function MovieCarousel({type, id}) {
    const fakeData = [
        {
            name: 'Tom and Jerry',
            country: 'Mỹ',
            rating: 10,
            duration: 120,
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut hendrerit leo at massa lacinia euismod. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu venenatis sapien.'
        },
        {
            name: 'Tom and Jerry',
            country: 'Mỹ',
            rating: 10,
            duration: 120,
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut hendrerit leo at massa lacinia euismod. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu venenatis sapien.'
        },
        {
            name: 'Tom and Jerry',
            country: 'Mỹ',
            rating: 10,
            duration: 120,
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut hendrerit leo at massa lacinia euismod. Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu venenatis sapien.'
        }
    ]
    const {user} = useContext(UserContext);
    const [movies, setMovies] = useState([]);


    const responsive1 = {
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
    const responsive2 = {
        sm: {
            breakpoint: { max: 1600, min: 768 },
            items: 2
        },
        xs: {
            breakpoint: { max: 768, min: 0 },
            items: 1
        },
    };

    useEffect(() => {
        if (type === "Phim tương tự") {
            getMoviesSimilar(id, user.token)
                .then(result => {
                    if (result.isSuccess) setMovies(result.data)
                })
        } else if (type ==="Dành cho bạn") {
            getRecommendMovies(user.token)
                .then(result => {
                    if (result.isSuccess) {
                        if (result.data) setMovies(result.data)
                    }
                })
        } else if (type ==="Xu hướng") {
            getSortedMovies("num_save", user.token) 
                .then (result => {
                    if (result.isSuccess) setMovies(result.data);
                })
        } else if (type == "Được xếp hạng cao nhất") {
            getSortedMovies("rating", user.token) 
                .then (result => {
                    if (result.isSuccess) setMovies(result.data);
                })
        }
    
    }, [])

    return (
        <div>
            {
                movies && movies.length > 0 &&
                <div className="movie-carousel">
                
                    <div className="name-title">{type}</div>
                    {
                        (type ==="Dành cho bạn")?
                        <Carousel
                            responsive={responsive2}
                        >
                            {
                                movies && movies.map((item, key) =>
                                    <MovieItem2
                                        movie={item}
                                        key={key}
                                    />
                                )   
                            }
                        </Carousel>
                        : 
                        <Carousel
                            responsive={responsive1}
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


                    }

                </div>

            }
        </div>
    )
}
export default memo(MovieCarousel)