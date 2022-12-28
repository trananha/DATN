import { API_URL, getResponse } from './utils';

export const rate = async (data) => {
    const url = API_URL + 'movies/rate/';
    const token = JSON.parse(localStorage.getItem("token"));
    const formData = new FormData();
    for (const value in data) {
        formData.append(value, data[value]);
    }
    let res
    await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': 'Bearer ' + token,
        },
        mode: 'cors',
        body: formData
    })
        .then(res => (res).json())
        .then(
            results => {
                res = getResponse(results, results.error);
                return res
            }
        )
        .catch(
            error => {
                res = getResponse(null, error);
                return res
            }
        )
    return res;
}

export const save = async (id) => {
    const url = API_URL + 'movies/save/';
    const token = JSON.parse(localStorage.getItem("token"));
    const data = JSON.stringify({
        movie_id: id
    })
    let res
    await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
        },
        mode: 'cors',
        body: data
    })
        .then(res => (res).json())
        .then(
            results => {
                res = getResponse(results, results.error);
                return res
            }
        )
        .catch(
            error => {
                res = getResponse(null, error);
                return res
            }
        )
    return res;
}

export const hide = async (id) => {
    const url = API_URL + 'movies/hide/';
    const token = JSON.parse(localStorage.getItem("token"));
    const data = JSON.stringify({
        movie_id: id
    })
    let res
    await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
        },
        mode: 'cors',
        body: data
    })
        .then(res => (res).json())
        .then(
            results => {
                res = getResponse(results, results.error);
                return res
            }
        )
        .catch(
            error => {
                res = getResponse(null, error);
                return res
            }
        )
    return res;
}