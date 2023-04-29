
import { API_URL, getResponse} from "./utils";


export const getProfile = async () => {
    const token = JSON.parse(localStorage.getItem('token'))
    const url = API_URL + "users/info/";
    let result;
    await fetch(url, {
        method: 'GET',
        headers: {
            //'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        mode: 'cors'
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