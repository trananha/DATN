import { API_URL, getResponse } from './utils';

export const login = async (data) => {
    const url = API_URL + 'oauths/log_in/';
    const formData = new FormData();

    let res
    for (const value in data) {
        formData.append(value, data[value]);
    }
    
    await fetch(url, {
        method: 'POST',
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

export const signup = async (data) => {
    const url = API_URL + 'users/sign_up/';
    const formData = new FormData();

    let res
    for (const value in data) {
        formData.append(value, data[value]);
    }
    
    await fetch(url, {
        method: 'POST',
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

export const logout = async () => {
    const url = API_URL + 'oauths/log_out/';
    const token = JSON.parse(localStorage.getItem("token"));
    let res
    await fetch(url, {
        method: 'PUT',
        mode: 'cors',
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