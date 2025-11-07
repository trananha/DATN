import { API_URL, getResponse } from "./utils";

export const create_room = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"));
    const url = API_URL + 'room/create/';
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

export const getRooms = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"));
    const url = API_URL + 'room/get_by_branch/';
    const stringData = JSON.stringify({
        branch_id: data
    })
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

export const editRoom = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"));
    const url = API_URL + 'room/edit/';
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