export const API_URL = "https://bkucinema.herokuapp.com/";
export const getResponse = (response, error) => {
    return {
        data: response?.data,
        isSuccess: (error === 0),
        message: response?.message,
    }
}