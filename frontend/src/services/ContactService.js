import { API_URL, getResponse } from './utils';

export const send_contact = async (data) => {
    const url = API_URL + 'contact/send/';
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

export const getContacts = async (token) => {
    const url = API_URL + 'contact/get/';
    let res
    await fetch(url, {
        method: 'GET',
        headers: {
            //'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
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

export const reply_contact = async (data, token) => {
    const url = API_URL + 'contact/reply/';
    const formData = new FormData();
    let res
    for (const value in data) {
        formData.append(value, data[value]);
    }
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: formData,
        headers: {
            //'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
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


export const delete_contact = async (data, token) => {
    const url = API_URL + 'contact/delete/';
    const stringData = JSON.stringify(data)
    let res;
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: stringData,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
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

