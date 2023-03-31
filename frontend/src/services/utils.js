export const API_URL = "http://127.0.0.1:8000/";
export const getResponse = (response, error) => {
    return {
        data: response?.data,
        isSuccess: (error === 0),
        message: response?.message,
    }
}