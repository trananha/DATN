import { API_URL, getResponse } from "./utils";

export const getAllMovies = async () => {
    const url = API_URL + 'movies/all/';
    console.log(url);
    let result;
    await fetch(url, {
        mode: 'cors'
    }
    )
        .then(res => {
            return res.json();
        })
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result; 
}

export const getDetailMovie = async (uid) => {
    const url = API_URL + 'movies/detail/';
    let result;
    // const formData = new FormData();
    // formData.append('movie_uid', uid);
    const data = JSON.stringify({
        movie_uid: uid
    })
    await fetch(url, {
        mode: 'cors',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: data
    })
        .then(res => res.json())
        .then(res => {
            result = getResponse(res, res.error);
        })
        .catch(error => {
            result = getResponse(null, error);
        });
    return result;
}