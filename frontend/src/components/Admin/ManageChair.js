import React, {memo, useState, useCallback, useEffect} from "react";
import {Table,Space, Input} from "antd";
import EditChair from "../Modal/EditChair";
import { getChairs } from "../../services/SeatService";
import { useLocation } from "react-router-dom";
const {Search} = Input


function ManageChair () {
    const idRoom = useLocation().search;
    const id = new URLSearchParams(idRoom).get("id_room");

    
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState('');
    const [chair, setChair] = useState({})


    const [editChairVisible, setEditChairVisible] = useState(false);
    const handleCloseEditChair = useCallback(() => {
        setEditChairVisible(false);
    }, [])


    const setKey = text => {
        return text.id
    }
    const columns = [
        {
            title: 'Tên ghế',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Cột',
            dataIndex: 'column_no',
            key: 'column_no',
        },
        {
            title: 'Hàng',
            dataIndex: 'row_no',
            key: 'row_no',
        },
        {
            title: 'Loại ghế',
            dataIndex: 'chair_type',
            key: 'chair_type',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'status',
            key: 'Bình thường',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, chair) => <Space size="middle">
                <span
                    onClick={() => {
                        setEditChairVisible(true);
                        setChair(chair)
                    }}
                >Thông tin</span>
               
            </Space>
        }
    ]
    

    const getAllChairs = useCallback(() => {
        getChairs({room_id: id})
            .then(result => {
                if (result.isSuccess) {
                    setData(result.data.chair)
                }
            })
    }, [id])

    useEffect(() => {
        getAllChairs();
    }, [getAllChairs])

    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>Quản lý ghế</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên ghế..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                        onSearch={word => setKeyword(word)}
                        onPressEnter={e => setKeyword(e.target.value)}
                    />
                   
                    {
                        editChairVisible &&
                        <EditChair
                            onClose={handleCloseEditChair}
                            isModalVisible={editChairVisible}
                            chair={chair}
                            getAllChairs={getAllChairs}
                            
                        />

                    }
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={data.filter(item => item.name.includes(keyword))}
                clasName="table"
                rowKey={setKey}
            />
         


        </div>
    )
}
export default memo(ManageChair);
