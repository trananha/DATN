import { API_URL, getResponse } from "./utils";
export const addNews = async (data) => {
    
    const token = JSON.parse(localStorage.getItem("token"));
    const url = API_URL + 'news/create/';
    const formData = new FormData();
    for (const value in data) {
        formData.append(value, data[value]);
    }
    let res
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: formData,
        headers: {
            'Authorization': 'Bearer ' + token
        }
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

export const getNews = async () => {
    const url = API_URL + 'news/all/';
    let res;
    await fetch(url, {
        method: 'GET',
        mode: 'cors',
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

export const editNews = async (data) => {
    
    const token = JSON.parse(localStorage.getItem("token"));
    const url = API_URL + 'news/edit/';
    const stringData = JSON.stringify(data);
    let res
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: stringData,
        headers: {
            
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        }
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