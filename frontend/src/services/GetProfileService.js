import { API_URL, getResponse} from "./utils";

export const getProfile = async (token) => {
    const url = API_URL + "...";
    let result;
    await fetch(url, {
        method: "GET",
        headers: {
            'Authorization': 'Bearer' + token
        }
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