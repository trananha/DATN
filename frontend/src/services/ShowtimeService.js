import { API_URL, getResponse } from "./utils";

export const createShowtimes = async (data, token) => {
    const url = API_URL + 'showtime/create/';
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

export const getShowtimesOfAMovie = async (data) => {
    console.log(data);
    const url = API_URL + 'showtime/get/';
    const stringData = JSON.stringify({
        movie_id: data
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

export const filterShowtimes = async (data) => {
    const url = API_URL + 'showtime/filter/';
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

// export const getShowtimes = async (token) => {
//     const url = API_URL + 'showtime/list/';
//     let res
    
//     await fetch(url, {
//         method: 'GET',
//         mode: 'cors',
//         headers: {
//             'Content-Type': 'application/json',
//             'Authorization': 'Bearer ' + token
//         }
//     })
//         .then(res => (res).json())
//         .then(
//             results => {
//                 res = getResponse(results, results.error);
//                 return res
//             }
//         )
//         .catch(
//             error => {
//                 res = getResponse(null, error);
//                 return res
//             }
//         )
//     return res;
// }

export const filterAllShowtimes = async (data) => {
    const url = API_URL + 'showtime/list_showtime_date/';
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

export const customShowtime = async (data) => {
    const url = API_URL + 'showtime/custom/';
    const stringData = JSON.stringify(data)
    const token = JSON.parse(localStorage.getItem("token"));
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

export const deleteShowtime = async (data) => {
    const url = API_URL + 'showtime/delete/';
    const stringData = JSON.stringify(data)
    const token = JSON.parse(localStorage.getItem("token"));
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


