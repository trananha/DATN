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
        admin: false,
    })
    const [nameUser, setNameUser] = useState('');
    const {token, setToken} = useToken();
    useEffect(() => {
        if (token) {
            getProfile(token)
                .then(data => {
                    if (data.isSuccess) {
                        console.log(data)
                        setUser({
                            data: data.data,
                            token: token,
                            auth: true,
                            admin: data.data.is_admin,
                        })
                        setNameUser(data.data.nick_name)
                    } else localStorage.removeItem('token');
                })
                
        }
    }, [token])

    const signIn = data => {
        let result = login(data);
        result.then(data => {
            if (data.isSuccess) {
                setToken(data.data.token);
                setUser({
                    data: data.author,
                    token: token,
                    auth: true,
                    admin: data.data.author.is_admin
                })
                setNameUser(data.data.author.nick_name)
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