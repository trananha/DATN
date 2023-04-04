import React, {memo, useState, useEffect, useContext} from "react";
import {Table, Button, Input, Select, DatePicker} from "antd";
import { getShowtimes } from "../../services/ShowtimeService";
import { UserContext } from "../UserProvider";

function ManageShowtimeComp () {
    const {user} = useContext(UserContext)
    const token = user.token;
    
  
    const [data, setData] = useState([
        {
            movie: 'Nàng tiên cá',
            show_time: '09:30',
            is_soldout: false
        },
        {
            movie: 'Conan: Tàu ngầm sắt màu đen',
            show_time: '09:30',
            is_soldout: false
        },
        {
            movie: 'Conan: Tàu ngầm sắt màu đen',
            show_time: '09:30',
            is_soldout: false
        },

    ]);
    const [keyword, setKeyword] = useState('');
 

    const setKey = text => {
        return text.uid
    }
    const columns = [
        {
            title: 'Giờ chiếu',
            dataIndex: 'show_time',
            key: 'show_time',
        },
        {
            title: 'Phim',
            dataIndex: 'movie',
            key: 'movie',
            render: (_, text) => (
                <>{text.movie || ""}</>
            )
        },
      
        {
            title: 'Tình trạng',
            dataIndex: 'is_sold_out',
            key: 'is_sold_out',
            render: (_, text) => (
                <>{text.is_soldout? "Đã hết vé": "Còn vé"}</>
            )
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: () => (<>
                <Button type="primary">Chỉnh sửa</Button>
                <Button type="secondary">Xoá</Button>
            </>)
        }
    ]
    useEffect(() => {
        getShowtimes(token)
            .then(result => {
                if (result.isSuccess) setData(result.data)
            })
    }, [])
   
    return (
        <div className="main-content manage manage-showtime">
            <div className="name-title">
                <span>Quản lý suất chiếu</span>
                <div className="action">
                    <DatePicker
                        className="filter-item"
                        placeholder="Chọn ngày"
                    />
                    <Select
                        className="filter-item"
                        placeholder="Chọn chi nhánh"
                    />
                    <Button
                        type="primary"
                    >
                        Áp dụng
                    </Button>
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data}
                clasName="table"
                rowKey={setKey}
                bordered
                title={() => 'Header'}
            />
        
        </div>
    )
}
export default memo(ManageShowtimeComp);
