import { API_URL, getResponse } from "./utils";

export const getAllComments = async (id) => {
    const url = API_URL + 'comment/get/';
    const token = JSON.parse(localStorage.getItem("token"));
    const data = JSON.stringify({
        movie_id: id
    })
    let res;
    const header = (token)? {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token,
    } : {
        'Content-Type': 'application/json',
    }
    await fetch(url, {
        method: 'POST',
        headers: header,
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

export const sendComment = async (data) => {
    const url = API_URL + 'comment/send/';
    const token = JSON.parse(localStorage.getItem("token"));
    console.log(data, token)
    const stringData = JSON.stringify({
        ...data
    })
    let res
    await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token,
        },
        //mode: 'cors',
        body: stringData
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


export const likeComment = async (id) => {
    const url = API_URL + 'comment/like/';
    const token = JSON.parse(localStorage.getItem("token"));
    const data = JSON.stringify({
        comment_id: id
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
export const dislikeComment = async (id) => {
    const url = API_URL + 'comment/dislike/';
    const token = JSON.parse(localStorage.getItem("token"));
    const data = JSON.stringify({
        comment_id: id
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
