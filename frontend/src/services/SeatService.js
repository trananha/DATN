import {API_URL, getResponse} from './utils'
export const getSeats = async (data) => {
    const url = API_URL + 'seat/get_from_showtime/';
    const stringData = JSON.stringify({
        showtime_uid: data
    })
    let res
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: stringData,
        headers: {
            'Content-Type': 'application/json',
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