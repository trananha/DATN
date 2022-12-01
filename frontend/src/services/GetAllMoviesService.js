import { API_URL, getResponse } from "./utils";

export const getAllMovies = async () => {
    const url = API_URL + 'movies/all/';
    console.log(url)
    let result;
    await fetch(url, {
        mode: 'no-cors'
    }
    )
        .then(res => {
            console.log(res);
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