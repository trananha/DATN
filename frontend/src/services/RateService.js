import { API_URL, getResponse } from './utils';

export const rate = async (data) => {
    const url = API_URL + 'oauths/log_in/';
    const token = localStorage.getItem("token");
    let res
    await fetch(url, {
        method: 'POST',
        header: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer' + token,
        },
        mode: 'cors',
        body: JSON.stringify(data)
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