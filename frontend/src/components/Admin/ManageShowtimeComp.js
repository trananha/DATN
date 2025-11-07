import React, {memo, useState, useEffect, useContext} from "react";
import {Table, Button, Input} from "antd";
import { getShowtimes } from "../../services/ShowtimeService";
import { UserContext } from "../UserProvider";

function ManageShowtimeComp () {
    const {user} = useContext(UserContext)
    const token = user.token;
    
  
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');
 

    const setKey = text => {
        return text.uid
    }
    const columns = [
        {
            title: 'Phim',
            dataIndex: 'movie',
            key: 'movie',
            render: (_, text) => (
                <>{text.movie.name || ""}</>
            )
        },
        {
            title: 'Ngày chiếu',
            dataIndex: 'date',
            key: 'date',
        },
        
        {
            title: 'Phòng chiếu',
            dataIndex: 'room',
            key: 'room',
            render: (_, text) => (<>{text.room.name || ""} - {text.room.branch.name || ""}</>)
        },
        {
            title: 'Giờ chiếu',
            dataIndex: 'show_time',
            key: 'show_time',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'is_sold_out',
            key: 'is_sold_out',
            render: (_, text) => (
                <>{text.is_soldout? "Đã hết vé": "Còn vé"}</>
            )
        },
    ]
    useEffect(() => {
        getShowtimes(token)
            .then(result => {
                if (result.isSuccess) setData(result.data)
            })
    }, [])
   
    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>Quản lý suất chiếu</span>
                <div className="action">
                   
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data}
                clasName="table"
                rowKey={setKey}
            />
        
        </div>
    )
}
export default memo(ManageShowtimeComp);
