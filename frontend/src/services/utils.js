export const API_URL = "http://10.229.37.184:8000/";
export const getResponse = (response, error) => {
    return {
        data: response?.data,
        isSuccess: (error === 0),
        message: response?.message,
    }
}