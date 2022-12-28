import React, {useState, createContext, useEffect} from "react";
import useToken from "../hook/useToken";
import { getProfile } from "../services/GetProfileService";
import { login } from "../services/ProfileService";

export const UserContext = createContext();

const UserProvider = ({children}) => {
    const [user, setUser] = useState({
        data: {},
        token: "",
        auth: false,
    })
    const [nameUser, setNameUser] = useState('');
    const {token, setToken} = useToken();
    useEffect(() => {
        if (token) {
            getProfile(token)
                .then(data => {
                    setUser({
                        data: data.data,
                        token: token,
                        auth: true,
                    })
                    setNameUser(data.data.full_name)
                })
                
        }
    }, [token])



    const signIn = data => {
        let result = login(data);
        result.then(data => {
            if (data.isSuccess) {
                setToken(data.data.token);
                setUser({
                    data: data.data,
                    token: token,
                    auth: true
                })
                setNameUser(data.data.author.full_name)
                console.log(user.token)
            }
        })
        return result;
    }
    return (
        <UserContext.Provider value={{user, nameUser, signIn}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;