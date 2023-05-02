import {API_URL, getResponse} from './utils'
export const getSeats = async (data) => {
    const url = API_URL + 'seat/get_from_showtime/';
    const stringData = JSON.stringify(data)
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

export const addUser = async (data, token) => {
  
    const url = API_URL + 'seat/add_user/';
    const stringData = JSON.stringify(data)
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

export const canCelUser = async (data, token) => {
  
    const url = API_URL + 'seat/cancel/';
    const stringData = JSON.stringify(data)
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
return res
}

export const getChairs = async (data) => {
    const url = API_URL + 'seat/room/';
    const token = JSON.parse(localStorage.getItem('token'));
    const stringData = JSON.stringify(data)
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

export const editChair = async (data) => {
    
    const token = JSON.parse(localStorage.getItem("token"));
    const url = API_URL + 'seat/edit/';
    const stringData = JSON.stringify(data)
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