import { API_URL, getResponse } from "./utils";

export const createTicket = async (data, token) => {
    const url = API_URL + 'ticket/create/';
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

export const createOrder = async (data, token) => {
    const url = API_URL + 'ticket/create_order_zalopay/';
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

export const getTickets = async (token) => {
    const url = API_URL + 'ticket/list/';
    let res
    
    await fetch(url, {
        method: 'GET',
        mode: 'cors',       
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

export const getDetailTicket = async (data, token) => {
    const url = API_URL + 'ticket/detail/';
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

export const acceptTicket = async (data, token) => {
    const url = API_URL + 'ticket/accept/';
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

export const getNotAcceptTicket = async (token) => {

    const url = API_URL + 'ticket/not_accept/';
    let res
    
    await fetch(url, {
        method: 'GET',
        mode: 'cors',    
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


export const cancelTicket = async (data, token) => {
    const url = API_URL + 'ticket/cancel/';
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
