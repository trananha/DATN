export const API_URL = "http://192.168.220.158:8000/";
export const getResponse = (response, error) => {
    return {
        data: response?.data,
        isSuccess: (error === 0),
        message: response?.message,
    }
}