import React, {memo, useState, useCallback, useEffect} from "react";
import {Table, Button, Space, Input} from "antd";
import { useNavigate } from "react-router-dom";
import routeConstants from "../../utils/routeConstants";

const {Search} = Input


function ManageShowtimeComp () {
    const fakeData = [
        {
            id: 1,
            movie: 'Conan Movie 6',
            date: '20-3-2022',
            branch: 'Chi nhánh 1',
            room: 'Phòng 1',
            time: '20:30',
            is_soldout: true
        }
    ]
  
    const navigate = useNavigate();
    const [data, setData] = useState(fakeData);
    const [keyword, setKeyword] = useState('');
 

    const setKey = text => {
        return text.id
    }
    const columns = [
        {
            title: 'Phim',
            dataIndex: 'movie',
            key: 'movie',
        },
        {
            title: 'Ngày chiếu',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Chi nhánh',
            dataIndex: 'branch',
            key: 'branch',
        },
        {
            title: 'Phòng chiếu',
            dataIndex: 'room',
            key: 'room',
        },
        {
            title: 'Giờ chiếu',
            dataIndex: 'time',
            key: 'time',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'is_soldout',
            key: 'is_soldout',
            render: (_, text) => (
                <>{text.is_soldout? "Đã hết vé": "Còn vé"}</>
            )
        },
    ]
  
   
    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>QUẢN LÝ SUẤT CHIẾU</span>
                <div className="action">
                    <Button
                        type="primary"
                    >Lọc suất chiếu</Button>
                    
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={fakeData}
                clasName="table"
                rowKey={setKey}
            />
        
        </div>
    )
}
export default memo(ManageShowtimeComp);
