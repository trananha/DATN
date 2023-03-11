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

export const getContacts = async () => {
    const url = API_URL + 'contact/get/';
    const token = JSON.parse(localStorage.getItem("token"));
    console.log(token)
    let res
    await fetch(url, {
        method: 'GET',
        mode: 'cors',
        header: {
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


