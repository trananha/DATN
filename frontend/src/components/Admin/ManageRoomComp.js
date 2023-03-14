import React, {memo, useState, useCallback} from "react";
import {Table, Button, Space, Input} from "antd";
import DeleteRoom from "../Modal/DeleteRoom";
import AddRoom from "../Modal/AddRoom";
import { useLocation } from "react-router-dom";
const {Search} = Input


function ManageRoomComp () {
    const idBranch = useLocation().search;
    const id = new URLSearchParams(idBranch).get("id_branch");


    const [addRoomVisible, setAddRoomVisible] = useState(false);
    const [nameRoom, setNameRoom] = useState('');
    const handleCloseAddRoom = useCallback(() => {
        setAddRoomVisible(false);
    }, [])

    const [deleteRoomVisible, setDeleteRoomVisible] = useState(false);
    const handleCloseDeleteRoom = useCallback(() => {
        setDeleteRoomVisible(false);
    }, [])


    const columns = [
        {
            title: 'Tên phòng chiếu',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Số ghế',
            dataIndex: 'seat',
            key: 'seat',
        },
        {
            title: 'Tình trạng',
            dataIndex: 'status',
            key: 'status',
        },
        {
            title: 'Hành động',
            dataIndex: 'action',
            key: 'action',
            render: (_, Room) => <Space size="middle">
                <span>Thông tin</span>
                <span onClick={() => {
                    setNameRoom(Room.name)
                    setDeleteRoomVisible(true)
                }}>Xoá</span>
            </Space>
        }
    ]
    const fakeData = [
        {
            key: '1',
            name: 'Phòng chiếu 1',
            seat: '100',
            status: 'Đang hoạt động',
        },
        {
            key: '2',
            name: 'Phòng chiếu 1',
            seat: '100',
            status: 'Đang hoạt động',
        },
        {
            key: '3',
            name: 'Phòng chiếu 1',
            seat: '100',
            status: 'Đang hoạt động',
        },
    ]
    return (
        <div className="main-content manage">
            <div className="name-title">
                <span>QUẢN LÝ PHÒNG CHIẾU: CHI NHÁNH 1</span>
                <div className="action">
                    <Search
                        placeholder="Nhập tên phòng chiếu..."
                        allowClear
                        enterButton="Tìm kiếm"
                        style={{width: '240px'}}
                    />
                    <Button 
                        type="primary"
                        onClick={() => setAddRoomVisible(true)}
                    >Thêm phòng chiếu
                    </Button>
                    <AddRoom
                        onClose={handleCloseAddRoom}
                        isModalVisible={addRoomVisible}
                        idBranch={id}
                    />
                    
                </div>
            </div>
            
            <Table
                columns={columns}
                dataSource={fakeData}
                clasName="table"
            />
            <DeleteRoom
                onClose={handleCloseDeleteRoom}
                isModalVisible={deleteRoomVisible}
                nameRoom={nameRoom}
            />


        </div>
    )
}
export default memo(ManageRoomComp);
