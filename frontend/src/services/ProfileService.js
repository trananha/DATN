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
    const stringData = JSON.stringify(data);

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


export const editProfile = async (data) => {
    const url = API_URL + 'users/edit/';
    const token = JSON.parse(localStorage.getItem('token'))
    let res
    const stringData = JSON.stringify(data);
    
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

export const setAvatar = async (data) => {
    const url = API_URL + 'users/set_avatar/';
    console.log(data)
    const token = JSON.parse(localStorage.getItem('token'))
    let res
    const formData = new FormData();
    for (const value in data) {
        formData.append(value, data[value]);
    }
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: formData,
        headers: {
            
            // 'Content-Type': 'application/json',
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
export const activate = async (data) => {
    const url = API_URL + 'users/activate/';
    const stringData = JSON.stringify(data)
    let res
    
    await fetch(url, {
        method: 'POST',
        mode: 'cors',
        body: stringData,
        headers: {
            'Content-Type': 'application/json'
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